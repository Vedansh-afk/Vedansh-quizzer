import { useState } from 'react';
import { Check, Copy, ExternalLink, Pin, Plus, Search, Trash2 } from 'lucide-react';
import type { KeepStyleNote, SubjectId } from '../types';

const NOTE_COLORS: Record<KeepStyleNote['color'], { bg: string; border: string; swatch: string }> = {
  white: { bg: '#FFFFFF', border: '#E2E8F0', swatch: '#FFFFFF' },
  sky: { bg: '#F0F9FF', border: '#BAE6FD', swatch: '#BAE6FD' },
  emerald: { bg: '#ECFDF5', border: '#A7F3D0', swatch: '#A7F3D0' },
  amber: { bg: '#FFFBEB', border: '#FDE68A', swatch: '#FDE68A' },
  rose: { bg: '#FFF1F2', border: '#FECDD3', swatch: '#FECDD3' },
  lavender: { bg: '#F5F3FF', border: '#DDD6FE', swatch: '#DDD6FE' },
};

interface QuickNotesBoardProps {
  notes: KeepStyleNote[];
  onSaveNote: (note: KeepStyleNote) => void;
  onDeleteNote: (id: string) => void;
}

export function QuickNotesBoard({ notes, onSaveNote, onDeleteNote }: QuickNotesBoardProps) {
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [checklistInput, setChecklistInput] = useState('');
  const [color, setColor] = useState<KeepStyleNote['color']>('amber');
  const [subjectTag, setSubjectTag] = useState<SubjectId | 'general'>('general');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !body.trim() && !checklistInput.trim()) return;

    const checklist = checklistInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((text, idx) => ({ id: `chk-${Date.now()}-${idx}`, text, done: false }));

    onSaveNote({
      id: `note-${Date.now()}`,
      title: title.trim() || 'Quick Study Note',
      body: body.trim(),
      checklist,
      color,
      pinned: false,
      subjectTag,
      updatedAt: new Date().toISOString(),
    });
    setTitle('');
    setBody('');
    setChecklistInput('');
  };

  const toggleCheck = (note: KeepStyleNote, itemId: string) => {
    onSaveNote({
      ...note,
      checklist: note.checklist.map((c) => (c.id === itemId ? { ...c, done: !c.done } : c)),
      updatedAt: new Date().toISOString(),
    });
  };

  const copyForKeep = async (note: KeepStyleNote) => {
    const lines = [
      note.title,
      note.body,
      ...note.checklist.map((c) => `${c.done ? '[x]' : '[ ]'} ${c.text}`),
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      setCopiedId(note.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in sandbox
    }
  };

  const filtered = notes
    .filter((n) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.checklist.some((c) => c.text.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900">Quick Study Notes</h2>
          <p className="text-slate-600 mt-1 max-w-2xl">
            Pin Keep-style revision cards and checklists stored privately on this device. Direct Google Keep sync requires an enterprise Workspace account, so use Copy for Keep to paste any note directly into Google Keep.
          </p>
        </div>
        <a
          href="https://keep.google.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Open Google Keep <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Composer */}
      <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="grid sm:grid-cols-[1fr_180px] gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title…"
            aria-label="Note title"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
          />
          <select
            value={subjectTag}
            onChange={(e) => setSubjectTag(e.target.value as SubjectId | 'general')}
            aria-label="Note subject"
            className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            <option value="general">General</option>
            <option value="maths">Maths</option>
            <option value="science">Science</option>
            <option value="sst">SST</option>
            <option value="sanskrit">Sanskrit</option>
            <option value="english">English</option>
            <option value="hindi">Hindi</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <textarea
            rows={2}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write a quick reminder, formula, or definition…"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
          />
          <textarea
            rows={2}
            value={checklistInput}
            onChange={(e) => setChecklistInput(e.target.value)}
            placeholder="Checklist items (one per line)…"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {(Object.keys(NOTE_COLORS) as KeepStyleNote['color'][]).map((key) => (
              <button
                key={key}
                type="button"
                aria-label={`Set note color ${key}`}
                onClick={() => setColor(key)}
                className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                  color === key ? 'border-slate-900 scale-110' : 'border-slate-300'
                }`}
                style={{ backgroundColor: NOTE_COLORS[key].swatch }}
              />
            ))}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Note
          </button>
        </div>
      </form>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your notes…"
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
        />
      </div>

      {/* Notes Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-sm text-slate-500">
          No notes match your search yet.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((note) => {
            const palette = NOTE_COLORS[note.color] ?? NOTE_COLORS.white;
            return (
              <article
                key={note.id}
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4 shadow-sm"
                style={{ backgroundColor: palette.bg, borderColor: palette.border }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display font-semibold text-slate-900">{note.title}</h4>
                    <button
                      type="button"
                      aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
                      onClick={() => onSaveNote({ ...note, pinned: !note.pinned })}
                      className={`p-1 rounded-lg cursor-pointer ${
                        note.pinned ? 'text-amber-600' : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>
                  </div>

                  {note.body && (
                    <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{note.body}</p>
                  )}

                  {note.checklist.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {note.checklist.map((item) => (
                        <li key={item.id}>
                          <label className="flex items-start gap-2 text-sm text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={item.done}
                              onChange={() => toggleCheck(note, item.id)}
                              className="mt-1 accent-[#059669]"
                            />
                            <span className={item.done ? 'line-through text-slate-400' : ''}>{item.text}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-black/5 text-xs text-slate-500">
                  <span className="capitalize">{note.subjectTag ?? 'general'}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyForKeep(note)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md hover:bg-black/5 text-slate-700 font-medium cursor-pointer"
                    >
                      {copiedId === note.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === note.id ? 'Copied' : 'Copy for Keep'}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete note ${note.title}`}
                      onClick={() => onDeleteNote(note.id)}
                      className="p-1 rounded-md text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
