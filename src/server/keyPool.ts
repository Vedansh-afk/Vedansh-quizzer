const PLACEHOLDER_VALUES = new Set([
  'MY_GEMINI_API_KEY',
  'YOUR_GEMINI_API_KEY',
  'MY_API_KEY',
  'REPLACE_ME',
  'TODO',
  '',
]);

export interface KeySlot {
  id: number;
  label: string;
  key: string;
  cooldownUntil: number;
  consecutiveFailures: number;
  quotaHits: number;
  successes: number;
  totalLatencyMs: number;
  lastError: string | null;
  lastUsedAt: number | null;
  revoked: boolean;
}

export interface KeySlotPublicHealth {
  id: number;
  label: string;
  state: 'ready' | 'cooling' | 'revoked';
  cooldownSecondsLeft: number;
  successes: number;
  quotaHits: number;
  avgLatencyMs: number | null;
}

export interface PoolStatus {
  configured: boolean;
  poolSize: number;
  availableCount: number;
  coolingCount: number;
  revokedCount: number;
  totalRequests: number;
  totalFailovers: number;
  activeSlotId: number | null;
  poolMode: 'round-robin-failover';
  slots: KeySlotPublicHealth[];
}

export interface ExtractedKey {
  label: string;
  key: string;
}

function isPlaceholder(value: string): boolean {
  const upper = value.toUpperCase();
  if (PLACEHOLDER_VALUES.has(upper)) return true;
  if (/^(MY_|YOUR_|ENTER_|INSERT_|REPLACE_|EXAMPLE_|SAMPLE_)/.test(upper)) return true;
  if (value.length < 12) return true;
  return false;
}

function isCandidateEnvName(name: string): boolean {
  const upper = name.toUpperCase();
  // Exclude non-API-key runtime metadata
  if (
    upper.includes('RUNTIME') ||
    upper.includes('PROJECT') ||
    upper.includes('CLIENT_ID') ||
    upper.includes('EMAIL') ||
    upper.includes('URL') ||
    upper.includes('BUCKET') ||
    upper.includes('REGION') ||
    upper.includes('PATH')
  ) {
    return false;
  }
  return (
    /^(GEMINI|GOOGLE|GENAI)_?(API_?)?KEYS?(_[A-Z0-9]+)*$/.test(upper) ||
    /^(BACKUP|SECONDARY|ALT|EXTRA)_?(GEMINI|GOOGLE|GENAI)?_?(API_?)?KEYS?(_[A-Z0-9]+)*$/.test(upper) ||
    /^(API_?KEY_?POOL|API_?KEYS|API_?KEY_[0-9]+)$/.test(upper) ||
    /(GEMINI|GOOGLE|GENAI).*KEY/.test(upper)
  );
}

function splitKeyValues(raw: string): string[] {
  return raw
    .split(/[\s,;\n\r]+/)
    .map((part) => part.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean);
}

export function extractNamedApiKeysFromEnv(
  env: Record<string, string | undefined>
): ExtractedKey[] {
  const seen = new Set<string>();
  const collected: ExtractedKey[] = [];

  const addFromRaw = (raw: string | undefined, baseLabel: string) => {
    if (!raw) return;
    const parts = splitKeyValues(raw);
    parts.forEach((part, idx) => {
      if (isPlaceholder(part) || seen.has(part)) return;
      seen.add(part);
      collected.push({
        label: parts.length > 1 ? `${baseLabel}[${idx + 1}]` : baseLabel,
        key: part,
      });
    });
  };

  // Priority order for primary/common keys
  const priority = [
    'GEMINI_API_KEY',
    'GOOGLE_API_KEY',
    'GENAI_API_KEY',
    'GEMINI_API_KEYS',
    'GOOGLE_API_KEYS',
    'GENAI_API_KEYS',
    'API_KEY_POOL',
    'API_KEYS',
  ];
  const visited = new Set<string>();

  for (const name of priority) {
    visited.add(name);
    addFromRaw(env[name], name);
  }

  // Numbered keys 1..100
  for (let i = 1; i <= 100; i++) {
    for (const prefix of ['GEMINI_API_KEY_', 'GOOGLE_API_KEY_', 'GENAI_API_KEY_', 'API_KEY_']) {
      const name = `${prefix}${i}`;
      if (visited.has(name)) continue;
      visited.add(name);
      addFromRaw(env[name], name);
    }
  }

  // Any remaining Gemini / Google / GenAI key env vars (e.g., BACKUP_GEMINI_KEY, GEMINI_KEY_SCHOOL)
  const extraNames = Object.keys(env)
    .filter((k) => !visited.has(k) && isCandidateEnvName(k))
    .sort();

  for (const name of extraNames) {
    addFromRaw(env[name], name);
  }

  return collected;
}

export function extractApiKeysFromEnv(env: Record<string, string | undefined>): string[] {
  return extractNamedApiKeysFromEnv(env).map((entry) => entry.key);
}

function getErrorInfo(err: unknown): { status: number | undefined; message: string } {
  if (!err || typeof err !== 'object') {
    return { status: undefined, message: String(err ?? '') };
  }
  const e = err as { status?: number; code?: number; statusCode?: number; message?: string };
  return {
    status: typeof e.status === 'number' ? e.status : typeof e.code === 'number' ? e.code : e.statusCode,
    message: String(e.message ?? ''),
  };
}

export function parseRetryAfterMs(err: unknown): number | null {
  const { message } = getErrorInfo(err);
  const match = message.match(/retry\s*(?:in|after)\s*(\d+(?:\.\d+)?)\s*(ms|s|sec|seconds|m|min|minutes)?/i);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const unit = (match[2] || 's').toLowerCase();
  if (unit === 'ms') return Math.round(amount);
  if (unit.startsWith('m')) return Math.round(amount * 60_000);
  return Math.round(amount * 1000);
}

export function isQuotaOrRateLimitError(err: unknown): boolean {
  const { status, message } = getErrorInfo(err);
  return (
    status === 429 ||
    /RESOURCE_EXHAUSTED|quota|rate.?limit|too many requests|limit exceeded|daily limit|requests per minute|tokens per minute|429/i.test(
      message
    )
  );
}

export function isInvalidKeyError(err: unknown): boolean {
  const { status, message } = getErrorInfo(err);
  return (
    status === 401 ||
    status === 403 ||
    /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|expired|unauthenticated|billing/i.test(message)
  );
}

export function isTransientUpstreamError(err: unknown): boolean {
  const { status, message } = getErrorInfo(err);
  return (
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    /overloaded|UNAVAILABLE|DEADLINE_EXCEEDED|timeout|ECONNRESET|fetch failed/i.test(message)
  );
}

export function isRetryableKeyError(err: unknown): boolean {
  return isQuotaOrRateLimitError(err) || isInvalidKeyError(err) || isTransientUpstreamError(err);
}

export class GeminiKeyPool {
  private slots: KeySlot[];
  private cursor = 0;
  private cooldownMs: number;
  private maxCooldownMs: number;
  private totalRequests = 0;
  private totalFailovers = 0;
  private lastActiveSlotId: number | null = null;

  constructor(keys: Array<string | ExtractedKey>, cooldownMs = 30_000, maxCooldownMs = 300_000) {
    this.cooldownMs = cooldownMs;
    this.maxCooldownMs = maxCooldownMs;
    this.slots = [];
    this.mergeKeys(keys);
  }

  private mergeKeys(keys: Array<string | ExtractedKey>) {
    const existing = new Set(this.slots.map((s) => s.key));
    for (const entry of keys) {
      const normalized = typeof entry === 'string' ? { label: `Key`, key: entry } : entry;
      if (!normalized.key || existing.has(normalized.key)) continue;
      existing.add(normalized.key);
      this.slots.push({
        id: this.slots.length + 1,
        label: normalized.label,
        key: normalized.key,
        cooldownUntil: 0,
        consecutiveFailures: 0,
        quotaHits: 0,
        successes: 0,
        totalLatencyMs: 0,
        lastError: null,
        lastUsedAt: null,
        revoked: false,
      });
    }
  }

  syncFromEnv(env: Record<string, string | undefined>): number {
    const discovered = extractNamedApiKeysFromEnv(env);
    const before = this.slots.length;
    this.mergeKeys(discovered);
    return this.slots.length - before;
  }

  size(): number {
    return this.slots.length;
  }

  getStatus(now = Date.now()): PoolStatus {
    const slots: KeySlotPublicHealth[] = this.slots.map((s) => {
      const remainingMs = Math.max(0, s.cooldownUntil - now);
      return {
        id: s.id,
        label: `Slot #${s.id}`,
        state: s.revoked ? 'revoked' : remainingMs > 0 ? 'cooling' : 'ready',
        cooldownSecondsLeft: s.revoked ? 0 : Math.ceil(remainingMs / 1000),
        successes: s.successes,
        quotaHits: s.quotaHits,
        avgLatencyMs: s.successes > 0 ? Math.round(s.totalLatencyMs / s.successes) : null,
      };
    });

    const availableCount = slots.filter((s) => s.state === 'ready').length;
    const coolingCount = slots.filter((s) => s.state === 'cooling').length;
    const revokedCount = slots.filter((s) => s.state === 'revoked').length;

    return {
      configured: this.slots.length > 0,
      poolSize: this.slots.length,
      availableCount,
      coolingCount,
      revokedCount,
      totalRequests: this.totalRequests,
      totalFailovers: this.totalFailovers,
      activeSlotId: this.lastActiveSlotId,
      poolMode: 'round-robin-failover',
      slots,
    };
  }

  private pickNextSlot(triedIds: Set<number>, now: number): KeySlot | null {
    if (this.slots.length === 0) return null;

    // Pass 1: Round-robin healthy slots
    for (let offset = 0; offset < this.slots.length; offset++) {
      const idx = (this.cursor + offset) % this.slots.length;
      const slot = this.slots[idx];
      if (!triedIds.has(slot.id) && !slot.revoked && slot.cooldownUntil <= now) {
        this.cursor = (idx + 1) % this.slots.length;
        return slot;
      }
    }

    // Pass 2: Soonest-expiring cooling non-revoked slot
    let fallback: KeySlot | null = null;
    for (const slot of this.slots) {
      if (triedIds.has(slot.id) || slot.revoked) continue;
      if (!fallback || slot.cooldownUntil < fallback.cooldownUntil) {
        fallback = slot;
      }
    }
    return fallback;
  }

  async execute<T>(
    operation: (apiKey: string, slotId: number) => Promise<T>,
    nowFn: () => number = Date.now
  ): Promise<{ result: T; slotId: number; attempts: number; failovers: number }> {
    if (this.slots.length === 0) {
      throw new Error(
        'No Gemini API key is configured on the server. Add GEMINI_API_KEY (or comma-separated GEMINI_API_KEYS, GOOGLE_API_KEYS, or GEMINI_API_KEY_2, GEMINI_API_KEY_3...) in Settings > Secrets.'
      );
    }

    this.totalRequests += 1;
    const tried = new Set<number>();
    let lastError: unknown = null;
    let attempts = 0;
    let failovers = 0;

    while (tried.size < this.slots.length) {
      const now = nowFn();
      const slot = this.pickNextSlot(tried, now);
      if (!slot) break;

      tried.add(slot.id);
      attempts += 1;
      slot.lastUsedAt = now;

      try {
        const started = nowFn();
        const result = await operation(slot.key, slot.id);
        const latency = Math.max(0, nowFn() - started);
        slot.successes += 1;
        slot.consecutiveFailures = 0;
        slot.totalLatencyMs += latency;
        slot.lastError = null;
        slot.cooldownUntil = 0;
        this.lastActiveSlotId = slot.id;
        return { result, slotId: slot.id, attempts, failovers };
      } catch (err) {
        lastError = err;
        const message = err instanceof Error ? err.message : String(err);
        slot.lastError = message;

        if (isRetryableKeyError(err)) {
          slot.consecutiveFailures += 1;
          if (isInvalidKeyError(err)) {
            slot.revoked = true;
            slot.cooldownUntil = now + 10 * 60_000;
          } else if (isQuotaOrRateLimitError(err)) {
            slot.quotaHits += 1;
            const retryHint = parseRetryAfterMs(err);
            const backoff = retryHint
              ? Math.min(this.maxCooldownMs, Math.max(this.cooldownMs, retryHint))
              : Math.min(
                  this.maxCooldownMs,
                  this.cooldownMs * Math.pow(2, slot.consecutiveFailures - 1)
                );
            slot.cooldownUntil = now + backoff;
          } else {
            slot.cooldownUntil = now + Math.min(10_000, this.cooldownMs);
          }

          if (tried.size < this.slots.length) {
            failovers += 1;
            this.totalFailovers += 1;
          }
          continue;
        }
        throw err;
      }
    }

    const endNow = nowFn();
    const activeCooling = this.slots.filter((s) => !s.revoked && s.cooldownUntil > endNow);
    if (activeCooling.length > 0 && lastError && isQuotaOrRateLimitError(lastError)) {
      const shortestSec = Math.max(
        1,
        Math.ceil(Math.min(...activeCooling.map((s) => s.cooldownUntil - endNow)) / 1000)
      );
      throw new Error(
        `All ${this.slots.length} pooled Gemini API key(s) are cooling down — retry in ~${shortestSec}s or add more keys in Settings > Secrets.`
      );
    }

    const reason =
      lastError instanceof Error ? lastError.message : 'All pooled API keys hit quota limits.';
    throw new Error(`All ${this.slots.length} pooled Gemini API key(s) failed: ${reason}`);
  }
}
