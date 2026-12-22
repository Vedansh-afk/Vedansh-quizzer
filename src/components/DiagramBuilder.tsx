import { useRef, useState } from 'react';
import { ArrowRight, Circle, Diamond, Download, Plus, Save, Square, Trash2, Type } from 'lucide-react';
import type { CustomDiagram, DiagramArrow, DiagramShape, SubjectId } from '../types';

const PALETTES = [
  { name: 'Sky', fill: '#E0F2FE', stroke: '#0284C7' },
  { name: 'Emerald', fill: '#DCFCE7', stroke: '#059669' },
  { name: 'Amber', fill: '#FEF3C7', stroke: '#D97706' },
  { name: 'Rose', fill: '#FFE4E6', stroke: '#E11D48' },
  { name: 'Slate', fill: '#F1F5F9', stroke: '#475569' },
];

interface DiagramBuilderProps {
  savedDiagrams: CustomDiagram[];
  onSaveDiagram: (diagram: CustomDiagram) => void;
  onDeleteDiagram: (id: string) => void;
}

export function DiagramBuilder({
  savedDiagrams,
  onSaveDiagram,
  onDeleteDiagram,
}: DiagramBuilderProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [diagramId, setDiagramId] = useState<string>(() => savedDiagrams[0]?.id ?? `diag-${Date.now()}`);
  const [title, setTitle] = useState<string>(() => savedDiagrams[0]?.title ?? 'My Science Diagram');
  const [subjectId, setSubjectId] = useState<SubjectId | 'general'>(() => savedDiagrams[0]?.subjectId ?? 'science');
  const [shapes, setShapes] = useState<DiagramShape[]>(() => savedDiagrams[0]?.shapes ?? []);
  const [arrows, setArrows] = useState<DiagramArrow[]>(() => savedDiagrams[0]?.arrows ?? []);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [arrowLabel, setArrowLabel] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [dragging, setDragging] = useState<{ id: string; ox: number; oy: number } | null>(null);

  const selected = shapes.find((s) => s.id === selectedId) ?? null;

  const addShape = (kind: DiagramShape['kind']) => {
    const palette = PALETTES[shapes.length % PALETTES.length];
    const newShape: DiagramShape = {
      id: `sh-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      kind,
      x: 110 + (shapes.length % 5) * 44,
      y: 80 + (shapes.length % 4) * 42,
      width: kind === 'text' ? 140 : 126,
      height: kind === 'text' ? 40 : 66,
      label: kind === 'text' ? 'Note label' : kind === 'circle' ? 'Node' : kind === 'diamond' ? 'Check?' : 'Concept',
      fill: kind === 'text' ? 'transparent' : palette.fill,
      stroke: palette.stroke,
    };
    setShapes((prev) => [...prev, newShape]);
    setSelectedId(newShape.id);
  };

  const updateSelected = (patch: Partial<DiagramShape>) => {
    if (!selectedId) return;
    setShapes((prev) => prev.map((s) => (s.id === selectedId ? { ...s, ...patch } : s)));
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setShapes((prev) => prev.filter((s) => s.id !== selectedId));
    setArrows((prev) => prev.filter((a) => a.fromId !== selectedId && a.toId !== selectedId));
    setSelectedId(null);
    if (connectFrom === selectedId) setConnectFrom(null);
  };

  const handleShapeClick = (shapeId: string) => {
    if (connectFrom) {
      if (connectFrom !== shapeId) {
        const exists = arrows.some((a) => a.fromId === connectFrom && a.toId === shapeId);
        if (!exists) {
          setArrows((prev) => [
            ...prev,
            {
              id: `ar-${Date.now()}`,
              fromId: connectFrom,
              toId: shapeId,
              label: arrowLabel.trim() || undefined,
              color: '#0284C7',
            },
          ]);
        }
        setArrowLabel('');
      }
      setConnectFrom(null);
      return;
    }
    setSelectedId(shapeId);
  };

  const getSvgCoords = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 720,
      y: ((e.clientY - rect.top) / rect.height) * 400,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGGElement>, shape: DiagramShape) => {
    e.stopPropagation();
    if (connectFrom) {
      handleShapeClick(shape.id);
      return;
    }
    setSelectedId(shape.id);
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 720;
    const py = ((e.clientY - rect.top) / rect.height) * 400;
    setDragging({ id: shape.id, ox: px - shape.x, oy: py - shape.y });
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    const { x, y } = getSvgCoords(e);
    setShapes((prev) =>
      prev.map((s) =>
        s.id === dragging.id
          ? {
              ...s,
              x: Math.max(12, Math.min(708 - s.width, Math.round(x - dragging.ox))),
              y: Math.max(12, Math.min(388 - s.height, Math.round(y - dragging.oy))),
            }
          : s
      )
    );
  };

  const handlePointerUp = () => setDragging(null);

  const handleSave = () => {
    const record: CustomDiagram = {
      id: diagramId,
      title: title.trim() || 'Untitled Diagram',
      subjectId,
      shapes,
      arrows,
      updatedAt: new Date().toISOString(),
    };
    onSaveDiagram(record);
    setSavedNotice('Saved locally to your profile');
    window.setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleNew = () => {
    setDiagramId(`diag-${Date.now()}`);
    setTitle('New Study Diagram');
    setShapes([]);
    setArrows([]);
    setSelectedId(null);
    setConnectFrom(null);
  };

  const loadDiagram = (d: CustomDiagram) => {
    setDiagramId(d.id);
    setTitle(d.title);
    setSubjectId(d.subjectId);
    setShapes(d.shapes);
    setArrows(d.arrows);
    setSelectedId(null);
    setConnectFrom(null);
  };

  const exportSvg = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title || 'diagram').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const centerOf = (s: DiagramShape) => ({ cx: s.x + s.width / 2, cy: s.y + s.height / 2 });

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-label="Diagram title"
              placeholder="Diagram title…"
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 w-full sm:w-64"
            />
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value as SubjectId | 'general')}
              aria-label="Diagram subject"
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 bg-white"
            >
              <option value="science">Science</option>
              <option value="maths">Maths</option>
              <option value="sst">SST</option>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="sanskrit">Sanskrit</option>
              <option value="general">General</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleNew} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer">
              <Plus className="w-4 h-4" /> New
            </button>
            <button type="button" onClick={exportSvg} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer">
              <Download className="w-4 h-4" /> Export SVG
            </button>
            <button type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#0284C7] text-white hover:bg-[#0369A1] cursor-pointer">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        </div>

        {savedNotice && (
          <div className="px-5 py-2 bg-emerald-50 text-emerald-800 text-xs font-medium border-b border-emerald-100">
            {savedNotice}
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_280px]">
          {/* Canvas */}
          <div className="p-4 sm:p-5 bg-[#F8FAFC]">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <button type="button" onClick={() => addShape('rect')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0284C7] cursor-pointer">
                <Square className="w-3.5 h-3.5" /> Box
              </button>
              <button type="button" onClick={() => addShape('circle')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0284C7] cursor-pointer">
                <Circle className="w-3.5 h-3.5" /> Oval
              </button>
              <button type="button" onClick={() => addShape('diamond')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0284C7] cursor-pointer">
                <Diamond className="w-3.5 h-3.5" /> Decision
              </button>
              <button type="button" onClick={() => addShape('text')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0284C7] cursor-pointer">
                <Type className="w-3.5 h-3.5" /> Label
              </button>
              {selected && (
                <button
                  type="button"
                  onClick={() => setConnectFrom(connectFrom ? null : selected.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    connectFrom
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-amber-500'
                  }`}
                >
                  <ArrowRight className="w-3.5 h-3.5" /> {connectFrom ? 'Click target shape…' : 'Connect Arrow'}
                </button>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white diagram-grid overflow-hidden">
              <svg
                ref={svgRef}
                viewBox="0 0 720 400"
                className="w-full h-auto touch-none select-none"
                data-testid="diagram-builder-canvas"
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onClick={() => setSelectedId(null)}
              >
                <defs>
                  <marker id="builder-arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#0284C7" />
                  </marker>
                </defs>

                {arrows.map((arrow) => {
                  const from = shapes.find((s) => s.id === arrow.fromId);
                  const to = shapes.find((s) => s.id === arrow.toId);
                  if (!from || !to) return null;
                  const a = centerOf(from);
                  const b = centerOf(to);
                  return (
                    <g key={arrow.id}>
                      <line
                        x1={a.cx}
                        y1={a.cy}
                        x2={b.cx}
                        y2={b.cy}
                        stroke={arrow.color}
                        strokeWidth="2.5"
                        markerEnd="url(#builder-arrow)"
                      />
                      {arrow.label && (
                        <text
                          x={(a.cx + b.cx) / 2}
                          y={(a.cy + b.cy) / 2 - 6}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#0F172A"
                        >
                          {arrow.label}
                        </text>
                      )}
                    </g>
                  );
                })}

                {shapes.map((shape) => {
                  const isSel = shape.id === selectedId || shape.id === connectFrom;
                  const { cx, cy } = centerOf(shape);
                  return (
                    <g
                      key={shape.id}
                      onPointerDown={(e) => handlePointerDown(e, shape)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShapeClick(shape.id);
                      }}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      {shape.kind === 'rect' && (
                        <rect
                          x={shape.x}
                          y={shape.y}
                          width={shape.width}
                          height={shape.height}
                          rx="12"
                          fill={shape.fill}
                          stroke={isSel ? '#0F172A' : shape.stroke}
                          strokeWidth={isSel ? 3 : 2}
                        />
                      )}
                      {shape.kind === 'circle' && (
                        <ellipse
                          cx={cx}
                          cy={cy}
                          rx={shape.width / 2}
                          ry={shape.height / 2}
                          fill={shape.fill}
                          stroke={isSel ? '#0F172A' : shape.stroke}
                          strokeWidth={isSel ? 3 : 2}
                        />
                      )}
                      {shape.kind === 'diamond' && (
                        <polygon
                          points={`${cx},${shape.y} ${shape.x + shape.width},${cy} ${cx},${shape.y + shape.height} ${shape.x},${cy}`}
                          fill={shape.fill}
                          stroke={isSel ? '#0F172A' : shape.stroke}
                          strokeWidth={isSel ? 3 : 2}
                        />
                      )}
                      {shape.kind === 'text' && isSel && (
                        <rect
                          x={shape.x}
                          y={shape.y}
                          width={shape.width}
                          height={shape.height}
                          rx="6"
                          fill="rgba(2,132,199,0.06)"
                          stroke="#0284C7"
                          strokeDasharray="4 3"
                        />
                      )}
                      <text
                        x={cx}
                        y={cy + 4}
                        textAnchor="middle"
                        fontSize="12.5"
                        fontWeight="600"
                        fill="#0F172A"
                      >
                        {shape.label}
                      </text>
                    </g>
                  );
                })}

                {shapes.length === 0 && (
                  <text x="360" y="200" textAnchor="middle" fill="#94A3B8" fontSize="14">
                    Click Box, Oval, Decision, or Label above to start drawing your diagram
                  </text>
                )}
              </svg>
            </div>
          </div>

          {/* Inspector & Saved List */}
          <aside className="p-4 sm:p-5 border-t lg:border-t-0 lg:border-l border-slate-100 space-y-6 bg-white">
            {selected ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-slate-900">Selected Element</h4>
                  <button
                    type="button"
                    onClick={deleteSelected}
                    aria-label="Delete selected shape"
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Label</label>
                  <input
                    type="text"
                    value={selected.label}
                    onChange={(e) => updateSelected({ label: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Optional Arrow Label</label>
                  <input
                    type="text"
                    value={arrowLabel}
                    onChange={(e) => setArrowLabel(e.target.value)}
                    placeholder="e.g. causes, flows to…"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-900"
                  />
                </div>

                {selected.kind !== 'text' && (
                  <div>
                    <div className="text-xs font-medium text-slate-500 mb-1.5">Color</div>
                    <div className="flex gap-2">
                      {PALETTES.map((p) => (
                        <button
                          key={p.name}
                          type="button"
                          aria-label={`Set color ${p.name}`}
                          onClick={() => updateSelected({ fill: p.fill, stroke: p.stroke })}
                          className="w-7 h-7 rounded-full border-2 cursor-pointer"
                          style={{ backgroundColor: p.fill, borderColor: p.stroke }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">
                    Width: <span className="font-mono">{selected.width}px</span>
                  </label>
                  <input
                    type="range"
                    min={80}
                    max={240}
                    value={selected.width}
                    onChange={(e) => updateSelected({ width: Number(e.target.value) })}
                    className="w-full accent-[#0284C7]"
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Select any shape on the canvas to rename, recolor, resize, or connect it with an arrow.
              </p>
            )}

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <h4 className="text-sm font-semibold text-slate-900">Saved Diagrams ({savedDiagrams.length})</h4>
              {savedDiagrams.length === 0 ? (
                <p className="text-xs text-slate-500">No saved diagrams yet.</p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {savedDiagrams.map((d) => (
                    <div
                      key={d.id}
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border text-xs ${
                        d.id === diagramId ? 'border-[#0284C7] bg-sky-50/70' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => loadDiagram(d)}
                        className="text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <div className="font-semibold text-slate-900 truncate">{d.title}</div>
                        <div className="text-slate-500 capitalize">{d.subjectId} · {d.shapes.length} shapes</div>
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete diagram ${d.title}`}
                        onClick={() => onDeleteDiagram(d.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
