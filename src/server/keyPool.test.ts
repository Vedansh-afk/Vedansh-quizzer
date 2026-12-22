import test from 'node:test';
import assert from 'node:assert/strict';
import { extractApiKeysFromEnv, GeminiKeyPool, parseRetryAfterMs } from './keyPool.ts';

test('extractApiKeysFromEnv pools comma-separated GEMINI_API_KEY and all alternate naming conventions', () => {
  const keys = extractApiKeysFromEnv({
    GEMINI_API_KEY: 'AIzaPrimaryOne12345, AIzaPrimaryTwo12345',
    GOOGLE_API_KEY: 'AIzaGooglePrimaryKey1234',
    GEMINI_API_KEYS: 'AIzaKeyAlpha123456; AIzaKeyBeta123456\nAIzaKeyAlpha123456',
    GEMINI_API_KEY_2: 'AIzaKeyDelta123456',
    API_KEY_3: 'AIzaKeyThree123456',
    BACKUP_GEMINI_KEY: 'AIzaKeyBackup12345',
    BACKUP_API_KEY: 'AIzaGenericBackup12',
    SECONDARY_API_KEY_1: 'AIzaSecondaryOne123',
    GOOGLE_RUNTIME: 'should-ignore-not-a-key',
    GEMINI_API_KEY_URL: 'https://ignore.me',
    GEMINI_API_KEY_SHORT: 'short',
  });

  assert.deepEqual(keys, [
    'AIzaPrimaryOne12345',
    'AIzaPrimaryTwo12345',
    'AIzaGooglePrimaryKey1234',
    'AIzaKeyAlpha123456',
    'AIzaKeyBeta123456',
    'AIzaKeyDelta123456',
    'AIzaKeyThree123456',
    'AIzaGenericBackup12',
    'AIzaKeyBackup12345',
    'AIzaSecondaryOne123',
  ]);
});

test('GeminiKeyPool hot-syncs newly added environment keys without resetting existing health', async () => {
  const pool = new GeminiKeyPool(['AIzaFirstKey123456'], 10_000);
  const added = pool.syncFromEnv({
    GEMINI_API_KEY: 'AIzaFirstKey123456',
    GEMINI_API_KEY_2: 'AIzaSecondKey12345',
  });
  assert.equal(added, 1);
  assert.equal(pool.size(), 2);
});

test('parseRetryAfterMs extracts seconds and minutes hints from quota errors', () => {
  assert.equal(parseRetryAfterMs(new Error('Quota exceeded. Please retry in 45s.')), 45_000);
  assert.equal(parseRetryAfterMs(new Error('Retry after 2 minutes')), 120_000);
});

test('GeminiKeyPool automatically switches to next key on 429 quota limit and tracks failovers', async () => {
  const pool = new GeminiKeyPool(['key-a-1234567890', 'key-b-1234567890', 'key-c-1234567890'], 1000, 8000);
  const used: string[] = [];

  const res = await pool.execute(async (apiKey) => {
    used.push(apiKey);
    if (apiKey === 'key-a-1234567890') {
      throw Object.assign(new Error('429 RESOURCE_EXHAUSTED daily limit exceeded'), { status: 429 });
    }
    return 'success-from-b';
  });

  assert.equal(res.result, 'success-from-b');
  assert.equal(res.attempts, 2);
  assert.equal(res.failovers, 1);
  assert.deepEqual(used, ['key-a-1234567890', 'key-b-1234567890']);

  const status = pool.getStatus();
  assert.equal(status.poolSize, 3);
  assert.equal(status.coolingCount, 1);
  assert.equal(status.availableCount, 2);
  assert.equal(status.totalFailovers, 1);
  assert.equal(status.activeSlotId, 2);
});

test('GeminiKeyPool quarantines invalid 403 keys and succeeds with healthy backup', async () => {
  const pool = new GeminiKeyPool(['bad-key-12345678', 'good-key-12345678'], 1000);

  const res = await pool.execute(async (apiKey) => {
    if (apiKey.startsWith('bad-')) {
      throw Object.assign(new Error('API_KEY_INVALID'), { status: 403 });
    }
    return 'ok';
  });

  assert.equal(res.result, 'ok');
  const status = pool.getStatus();
  assert.equal(status.revokedCount, 1);
  assert.equal(status.availableCount, 1);
});

test('GeminiKeyPool throws when no keys are configured', async () => {
  const pool = new GeminiKeyPool([]);
  await assert.rejects(() => pool.execute(async () => 'x'), /No Gemini API key/i);
});

test('GeminiKeyPool reports poolMode and shortest cooldown seconds when all keys hit 429', async () => {
  const pool = new GeminiKeyPool(['quota-key-1-12345', 'quota-key-2-12345'], 15_000, 60_000);
  const status = pool.getStatus();
  assert.equal(status.poolMode, 'round-robin-failover');

  await assert.rejects(
    () =>
      pool.execute(async () => {
        throw Object.assign(new Error('429 RESOURCE_EXHAUSTED'), { status: 429 });
      }),
    /cooling down — retry in ~\d+s/i
  );
});
