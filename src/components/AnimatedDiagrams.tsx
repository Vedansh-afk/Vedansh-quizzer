import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { AnimatedDiagramId } from '../types';
import { sfx } from '../utils/sfx';

export interface DiagramMeta {
  id: AnimatedDiagramId;
  title: string;
  subject: string;
  summary: string;
}

export const ANIMATED_DIAGRAMS: DiagramMeta[] = [
  { id: 'electric-circuit', title: 'Electric Circuit & Conductors', subject: 'Science · Ch 3', summary: 'Toggle the switch and swap test materials to watch current flow and the bulb glow.' },
  { id: 'heat-transfer', title: 'Sea Breeze & Land Breeze', subject: 'Science · Ch 7', summary: 'Scrub between midday and midnight to see convection air loops shift along the coast.' },
  { id: 'acid-base-ph', title: 'Indicators & Litmus Lab', subject: 'Science · Ch 2', summary: 'Test everyday liquids and watch blue/red litmus and turmeric react immediately.' },
  { id: 'parallel-lines', title: 'Parallel Lines & Transversal', subject: 'Maths · Ch 5', summary: 'Slide the transversal angle and watch corresponding, alternate & co-interior angles update.' },
  { id: 'earth-moon-sun', title: 'Earth, Moon & Eclipses', subject: 'Science · Ch 12', summary: 'Orbit the Moon around Earth to spot Solar (New Moon) and Lunar (Full Moon) eclipses.' },
  { id: 'photosynthesis', title: 'Photosynthesis & Transport', subject: 'Science · Ch 10', summary: 'Adjust sunlight intensity to watch xylem water rise, O₂ bubbles escape, and phloem sugar flow.' },
  { id: 'fractions-lab', title: 'Fraction Area Multiplier', subject: 'Maths · Ch 8', summary: 'Visualize multiplying two fractions using an interactive overlapping rectangle grid.' },
  { id: 'water-cycle-climate', title: 'Water Cycle & Monsoon', subject: 'SST · Ch 2', summary: 'Raise solar heat to drive evaporation, cloud condensation, rain, and groundwater recharge.' },
  { id: 'light-reflection', title: 'Light Reflection & Prism', subject: 'Science · Ch 11', summary: 'Drag the incident ray angle to prove ∠i = ∠r on a plane mirror, or switch to prism spectrum.' },
  { id: 'sound-waves', title: 'Sound Wave Oscilloscope', subject: 'Science · Lab', summary: 'Tune frequency and amplitude to watch live waves morph and hear real synthesized pitch.' },
];

export function AnimatedDiagramSandbox({
  initialId = 'electric-circuit',
  compact = false,
}: {
  initialId?: AnimatedDiagramId;
  compact?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<AnimatedDiagramId>(initialId);

  useEffect(() => {
    setSelectedId(initialId);
  }, [initialId]);

  const active = ANIMATED_DIAGRAMS.find((d) => d.id === selectedId) ?? ANIMATED_DIAGRAMS[0];

  return (
    <div className="space-y-5">
      {!compact && (
        <div className="flex flex-wrap gap-2">
          {ANIMATED_DIAGRAMS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => { sfx.playTap(); setSelectedId(d.id); }}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                d.id === selectedId
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {d.title}
            </button>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-slate-500">{active.subject}</p>
            <h3 className="text-xl font-semibold text-slate-900">{active.title}</h3>
          </div>
          <p className="text-sm text-slate-600 max-w-md">{active.summary}</p>
        </div>

        <div className="p-5 sm:p-6">
          {selectedId === 'electric-circuit' && <CircuitSim />}
          {selectedId === 'heat-transfer' && <HeatBreezeSim />}
          {selectedId === 'acid-base-ph' && <AcidBaseSim />}
          {selectedId === 'parallel-lines' && <ParallelLinesSim />}
          {selectedId === 'earth-moon-sun' && <OrbitEclipseSim />}
          {selectedId === 'photosynthesis' && <PhotosynthesisSim />}
          {selectedId === 'fractions-lab' && <FractionsAreaSim />}
          {selectedId === 'water-cycle-climate' && <WaterCycleSim />}
          {selectedId === 'light-reflection' && <LightReflectionSim />}
          {selectedId === 'sound-waves' && <SoundWavesSim />}
        </div>
      </div>
    </div>
  );
}

function CircuitSim() {
  const [switchClosed, setSwitchClosed] = useState(true);
  const [material, setMaterial] = useState<'copper' | 'graphite' | 'wood' | 'rubber'>('copper');
  const [cells, setCells] = useState(2);

  const isConductor = material === 'copper' || material === 'graphite';
  const flowing = switchClosed && isConductor;
  const brightness = !flowing ? 0 : material === 'copper' ? (cells === 2 ? 1 : 0.6) : 0.45;

  const matInfo: Record<typeof material, { label: string; color: string; desc: string }> = {
    copper: { label: 'Copper wire', color: '#D97706', desc: 'Strong conductor — electrons flow freely.' },
    graphite: { label: 'Graphite rod', color: '#475569', desc: 'Non-metal conductor — bulb glows dimmer.' },
    wood: { label: 'Dry wood', color: '#A16207', desc: 'Insulator — blocks electric current completely.' },
    rubber: { label: 'Rubber band', color: '#64748B', desc: 'Insulator — keeps circuits safe from shocks.' },
  };

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#F8FAFC] diagram-grid rounded-xl border border-slate-200/80 p-4">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Interactive electric circuit diagram">
          {/* Base wire loop */}
          <rect x="70" y="52" width="380" height="156" rx="18" fill="none" stroke="#334155" strokeWidth="6" />
          {/* Animated current flow */}
          {flowing && (
            <rect
              x="70"
              y="52"
              width="380"
              height="156"
              rx="18"
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="4"
              className="animate-flow-dash"
              style={{ animationDuration: material === 'copper' && cells === 2 ? '0.65s' : '1.25s' }}
            />
          )}

          {/* Battery block on left */}
          <g transform="translate(46, 98)">
            <rect x="0" y="0" width="48" height="64" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
            <rect x="14" y="-8" width="20" height="8" rx="2" fill="#0284C7" />
            <text x="24" y="25" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="700">+</text>
            <text x="24" y="42" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono">{cells * 1.5}V</text>
            <text x="24" y="58" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="700">–</text>
          </g>

          {/* Bulb on top */}
          <g transform="translate(260, 52)">
            {flowing && (
              <circle cx="0" cy="-6" r={30 + brightness * 18} fill="#FDE047" opacity={brightness * 0.45} className="animate-pulse-halo" />
            )}
            <circle cx="0" cy="-6" r="26" fill={flowing ? '#FEF08A' : '#F1F5F9'} stroke="#334155" strokeWidth="2.5" />
            <path d="M-8 6 L-4 -8 L4 -8 L8 6" fill="none" stroke={flowing ? '#EA580C' : '#94A3B8'} strokeWidth="2.5" strokeLinecap="round" />
            <rect x="-12" y="18" width="24" height="14" rx="3" fill="#475569" />
            <text x="0" y="-42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600">
              {flowing ? 'LAMP ON' : 'LAMP OFF'}
            </text>
          </g>

          {/* Switch on right */}
          <g transform="translate(450, 130)">
            <rect x="-26" y="-32" width="52" height="64" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="0" cy="18" r="5" fill="#0F172A" />
            <circle cx="0" cy="-18" r="5" fill="#0F172A" />
            <line
              x1="0"
              y1="18"
              x2={switchClosed ? 0 : -18}
              y2={switchClosed ? -18 : -12}
              stroke={switchClosed ? '#059669' : '#DC2626'}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="0" y="48" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
              {switchClosed ? 'Switch ON' : 'Switch OFF'}
            </text>
          </g>

          {/* Test Material Slot on bottom */}
          <g transform="translate(260, 208)">
            <rect x="-74" y="-16" width="148" height="32" rx="8" fill="#FFFFFF" stroke={matInfo[material].color} strokeWidth="2.5" />
            <rect x="-52" y="-7" width="104" height="14" rx="4" fill={matInfo[material].color} />
            <text x="0" y="34" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">
              Test Object: {matInfo[material].label}
            </text>
          </g>
        </svg>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="text-xs font-medium text-slate-500 mb-1">Circuit State</div>
          <div className={`text-lg font-semibold ${flowing ? 'text-emerald-700' : 'text-rose-700'}`}>
            {flowing ? '● Closed — Current Flowing' : '○ Open — No Current'}
          </div>
          <p className="text-sm text-slate-600 mt-1">{matInfo[material].desc}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            sfx.playSwitch(!switchClosed);
            setSwitchClosed((s) => !s);
          }}
          className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            switchClosed
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-rose-600 text-white hover:bg-rose-700'
          }`}
        >
          Switch is {switchClosed ? 'ON (Closed)' : 'OFF (Open)'} — Click to Toggle
        </button>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Battery cells: <span className="font-mono tabular-nums">{cells} ({cells * 1.5} V)</span>
          </label>
          <input
            type="range"
            min={1}
            max={2}
            step={1}
            value={cells}
            onChange={(e) => setCells(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div>
          <div className="text-sm font-medium text-slate-700 mb-2">Place material in test gap</div>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(matInfo) as Array<keyof typeof matInfo>).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setMaterial(key)}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  material === key
                    ? 'bg-[#0284C7] text-white border-[#0284C7]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {matInfo[key].label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeatBreezeSim() {
  const [hour, setHour] = useState(14); // 14 = 2 PM Sea Breeze, 2 = 2 AM Land Breeze
  const isDay = hour >= 6 && hour < 18;
  const landTemp = isDay ? Math.round(28 + Math.sin(((hour - 6) / 12) * Math.PI) * 12) : Math.round(22 - Math.sin(((hour < 6 ? hour + 6 : hour - 18) / 12) * Math.PI) * 4);
  const seaTemp = isDay ? 27 : 26;
  const landWarmer = landTemp >= seaTemp;

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-4 overflow-hidden">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Sea breeze and land breeze convection diagram">
          <rect x="0" y="0" width="520" height="190" fill={isDay ? '#E0F2FE' : '#1E293B'} rx="12" />
          {/* Sun or Moon */}
          {isDay ? (
            <circle cx="96" cy="48" r="24" fill="#FBBF24" />
          ) : (
            <circle cx="96" cy="48" r="20" fill="#E2E8F0" />
          )}

          {/* Land & Sea */}
          <rect x="0" y="180" width="260" height="80" fill={landWarmer ? '#D97706' : '#92400E'} />
          <rect x="260" y="180" width="260" height="80" fill="#0284C7" />
          <text x="130" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">LAND ({landTemp}°C)</text>
          <text x="390" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">SEA ({seaTemp}°C)</text>

          {/* Convection Arrows */}
          {landWarmer ? (
            <>
              <path d="M130 165 L130 78 L390 78 L390 155" fill="none" stroke="#EF4444" strokeWidth="4" className="animate-flow-dash" />
              <path d="M390 162 L150 162" fill="none" stroke="#0EA5E9" strokeWidth="5" className="animate-flow-dash" />
              <text x="260" y="64" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700">Warm air rises over land → cools &amp; sinks over sea</text>
              <text x="260" y="150" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">← Cool SEA BREEZE flows inland</text>
            </>
          ) : (
            <>
              <path d="M390 165 L390 78 L130 78 L130 155" fill="none" stroke="#F97316" strokeWidth="4" className="animate-flow-dash" />
              <path d="M130 162 L370 162" fill="none" stroke="#38BDF8" strokeWidth="5" className="animate-flow-dash" />
              <text x="260" y="64" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">Warm air rises over sea → cools &amp; sinks over land</text>
              <text x="260" y="150" textAnchor="middle" fill="#E0F2FE" fontSize="12" fontWeight="700">Cool LAND BREEZE blows out →</text>
            </>
          )}
        </svg>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="text-xs font-medium text-slate-500">Current Wind Pattern</div>
          <div className="text-xl font-semibold text-slate-900 mt-1">
            {landWarmer ? 'Sea Breeze (Daytime)' : 'Land Breeze (Nighttime)'}
          </div>
          <p className="text-sm text-slate-600 mt-1">
            {landWarmer
              ? 'Land heats faster than water under sunlight. Warm air rises over land, pulling cool coastal air inward.'
              : 'At night, land loses heat faster than water. Warmer air rises over the sea, drawing cool air from land.'}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Time of Day: <span className="font-mono tabular-nums">{String(hour).padStart(2, '0')}:00</span>
          </label>
          <input
            type="range"
            min={0}
            max={23}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>Midnight</span>
            <span>Noon</span>
            <span>11 PM</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setHour(14)}
            className="flex-1 py-2 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 cursor-pointer"
          >
            Jump to 2 PM
          </button>
          <button
            type="button"
            onClick={() => setHour(2)}
            className="flex-1 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 cursor-pointer"
          >
            Jump to 2 AM
          </button>
        </div>
      </div>
    </div>
  );
}

function AcidBaseSim() {
  const samples = [
    { name: 'Lemon Juice', ph: 2.2, type: 'Acidic', liquid: '#FEF08A', blueLitmus: '#DC2626', redLitmus: '#DC2626', turmeric: '#FACC15', note: 'Citric acid turns blue litmus red.' },
    { name: 'Vinegar', ph: 3.0, type: 'Acidic', liquid: '#F8FAFC', blueLitmus: '#DC2626', redLitmus: '#DC2626', turmeric: '#FACC15', note: 'Contains acetic acid (sour taste).' },
    { name: 'Pure Water', ph: 7.0, type: 'Neutral', liquid: '#E0F2FE', blueLitmus: '#2563EB', redLitmus: '#DC2626', turmeric: '#FACC15', note: 'Neutral — no colour change on litmus.' },
    { name: 'Baking Soda', ph: 8.6, type: 'Basic', liquid: '#F1F5F9', blueLitmus: '#2563EB', redLitmus: '#2563EB', turmeric: '#B91C1C', note: 'Mild base — calms acidic ant bites!' },
    { name: 'Soap Solution', ph: 10.5, type: 'Basic', liquid: '#CCFBF1', blueLitmus: '#2563EB', redLitmus: '#2563EB', turmeric: '#991B1B', note: 'Turns red litmus blue & turmeric reddish-brown.' },
  ];
  const [idx, setIdx] = useState(0);
  const s = samples[idx];

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#F8FAFC] diagram-grid rounded-xl border border-slate-200/80 p-4">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Acid base indicator lab">
          {/* Beaker */}
          <path d="M135 55 L135 205 Q135 220 155 220 L365 220 Q385 220 385 205 L385 55" fill="none" stroke="#334155" strokeWidth="4" />
          <path d="M140 128 L380 128 L380 205 Q380 215 365 215 L155 215 Q140 215 140 205 Z" fill={s.liquid} opacity="0.92" />

          {/* Blue litmus strip */}
          <g transform="translate(185, 68)">
            <rect x="-14" y="0" width="28" height="62" fill="#2563EB" rx="2" />
            <rect x="-14" y="60" width="28" height="46" fill={s.blueLitmus} rx="2" />
            <text x="0" y="-12" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Blue Litmus</text>
          </g>

          {/* Red litmus strip */}
          <g transform="translate(260, 68)">
            <rect x="-14" y="0" width="28" height="62" fill="#DC2626" rx="2" />
            <rect x="-14" y="60" width="28" height="46" fill={s.redLitmus} rx="2" />
            <text x="0" y="-12" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Red Litmus</text>
          </g>

          {/* Turmeric strip */}
          <g transform="translate(335, 68)">
            <rect x="-14" y="0" width="28" height="62" fill="#FACC15" rx="2" />
            <rect x="-14" y="60" width="28" height="46" fill={s.turmeric} rx="2" />
            <text x="0" y="-12" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Turmeric</text>
          </g>

          <text x="260" y="244" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">
            {s.name} · {s.type} · pH {s.ph.toFixed(1)}
          </text>
        </svg>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="text-xs font-medium text-slate-500">Observed Result</div>
          <div className="text-xl font-semibold text-slate-900 mt-1">
            {s.name} — {s.type}
          </div>
          <p className="text-sm text-slate-600 mt-1">{s.note}</p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-700">Select a solution to dip indicators</div>
          {samples.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIdx(i)}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                idx === i
                  ? 'bg-[#059669] text-white border-[#059669]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{item.name}</span>
              <span className="font-mono text-xs opacity-85 tabular-nums">pH {item.ph.toFixed(1)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ParallelLinesSim() {
  const [angle, setAngle] = useState(62);
  const supplement = 180 - angle;
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad) * 140;
  const dy = Math.sin(rad) * 140;

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#F8FAFC] diagram-grid rounded-xl border border-slate-200/80 p-4">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Parallel lines and transversal angles">
          {/* Parallel Lines */}
          <line x1="40" y1="84" x2="480" y2="84" stroke="#0F172A" strokeWidth="3" />
          <line x1="40" y1="184" x2="480" y2="184" stroke="#0F172A" strokeWidth="3" />
          <text x="488" y="88" fontSize="13" fontWeight="700" fill="#0F172A">l</text>
          <text x="488" y="188" fontSize="13" fontWeight="700" fill="#0F172A">m</text>

          {/* Transversal */}
          <line
            x1={260 - dx}
            y1={134 + dy}
            x2={260 + dx}
            y2={134 - dy}
            stroke="#0284C7"
            strokeWidth="3.5"
          />

          {/* Angle dots and labels */}
          <circle cx={260 + 50 / Math.tan(rad)} cy="84" r="5" fill="#0284C7" />
          <circle cx={260 - 50 / Math.tan(rad)} cy="184" r="5" fill="#059669" />

          <text x={260 + 50 / Math.tan(rad) + 18} y="74" fontSize="13" fontWeight="700" fill="#0284C7" fontFamily="IBM Plex Mono">
            {angle}°
          </text>
          <text x={260 + 50 / Math.tan(rad) - 42} y="74" fontSize="13" fontWeight="700" fill="#D97706" fontFamily="IBM Plex Mono">
            {supplement}°
          </text>
          <text x={260 - 50 / Math.tan(rad) + 18} y="174" fontSize="13" fontWeight="700" fill="#0284C7" fontFamily="IBM Plex Mono">
            {angle}°
          </text>
          <text x={260 - 50 / Math.tan(rad) - 42} y="206" fontSize="13" fontWeight="700" fill="#0284C7" fontFamily="IBM Plex Mono">
            {angle}°
          </text>
          <text x={260 + 50 / Math.tan(rad) + 18} y="106" fontSize="13" fontWeight="700" fill="#D97706" fontFamily="IBM Plex Mono">
            {supplement}°
          </text>
        </svg>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Transversal Angle: <span className="font-mono tabular-nums font-semibold">{angle}°</span>
          </label>
          <input
            type="range"
            min={35}
            max={145}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between p-3 rounded-lg bg-sky-50 border border-sky-200/70">
            <span className="text-slate-700">Corresponding (F-pair)</span>
            <span className="font-mono font-semibold text-sky-800 tabular-nums">{angle}° = {angle}°</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200/70">
            <span className="text-slate-700">Alternate Interior (Z-pair)</span>
            <span className="font-mono font-semibold text-emerald-800 tabular-nums">{angle}° = {angle}°</span>
          </div>
          <div className="flex justify-between p-3 rounded-lg bg-amber-50 border border-amber-200/70">
            <span className="text-slate-700">Co-interior (C-pair sum)</span>
            <span className="font-mono font-semibold text-amber-800 tabular-nums">{angle}° + {supplement}° = 180°</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrbitEclipseSim() {
  const [moonAngle, setMoonAngle] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setMoonAngle((prev) => (prev + 2) % 360);
    }, 60);
    return () => window.clearInterval(timer);
  }, [playing]);

  const rad = (moonAngle * Math.PI) / 180;
  const mx = 310 + Math.cos(rad) * 95;
  const my = 130 + Math.sin(rad) * 70;

  const isSolarEclipse = moonAngle >= 166 && moonAngle <= 194;
  const isLunarEclipse = moonAngle <= 14 || moonAngle >= 346;

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#0F172A] rounded-xl border border-slate-700 p-4">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Earth Moon Sun eclipse orbit simulation">
          {/* Stars */}
          <circle cx="80" cy="40" r="1.5" fill="#CBD5E1" />
          <circle cx="190" cy="30" r="1.2" fill="#E2E8F0" />
          <circle cx="440" cy="52" r="1.5" fill="#CBD5E1" />
          <circle cx="465" cy="210" r="1.2" fill="#E2E8F0" />

          {/* Sun on left */}
          <circle cx="58" cy="130" r="44" fill="#F59E0B" />
          <circle cx="58" cy="130" r="56" fill="#F59E0B" opacity="0.18" />
          <text x="58" y="206" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="600">SUN</text>

          {/* Orbit ellipse */}
          <ellipse cx="310" cy="130" rx="95" ry="70" fill="none" stroke="#475569" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Shadow behind Earth */}
          <polygon points="310,110 475,92 475,168 310,150" fill="#020617" opacity="0.65" />

          {/* Earth */}
          <circle cx="310" cy="130" r="22" fill="#0284C7" />
          <path d="M298 122 Q308 115 318 124 Q312 138 302 135 Z" fill="#10B981" />
          <text x="310" y="168" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="600">EARTH</text>

          {/* Moon */}
          <circle cx={mx} cy={my} r="11" fill={isLunarEclipse ? '#B91C1C' : '#E2E8F0'} stroke="#FFFFFF" strokeWidth="1" />

          {(isSolarEclipse || isLunarEclipse) && (
            <text x="310" y="28" textAnchor="middle" fill={isSolarEclipse ? '#FDE047' : '#FCA5A5'} fontSize="14" fontWeight="700">
              {isSolarEclipse ? 'SOLAR ECLIPSE (Sun → Moon → Earth)' : 'LUNAR ECLIPSE (Sun → Earth → Moon)'}
            </text>
          )}
        </svg>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="text-xs font-medium text-slate-500">Alignment Phase</div>
          <div className="text-lg font-semibold text-slate-900 mt-1">
            {isSolarEclipse ? 'Solar Eclipse (New Moon)' : isLunarEclipse ? 'Lunar Eclipse (Full Moon)' : 'Normal Orbit'}
          </div>
          <p className="text-sm text-slate-600 mt-1">
            {isSolarEclipse
              ? 'Moon blocks sunlight from reaching a narrow band on Earth. Never look directly at the Sun!'
              : isLunarEclipse
                ? 'Earth’s shadow falls across the Full Moon, giving it a coppery glow. Safe to view with naked eyes!'
                : 'Slide to 180° for Solar Eclipse or 0° for Lunar Eclipse.'}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Pause' : 'Play Orbit'}
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setMoonAngle(180); }}
            className="px-3 py-2.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold hover:bg-amber-100 cursor-pointer"
          >
            Solar
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setMoonAngle(0); }}
            className="px-3 py-2.5 rounded-xl bg-rose-50 text-rose-900 border border-rose-200 text-xs font-semibold hover:bg-rose-100 cursor-pointer"
          >
            Lunar
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Moon Angle: <span className="font-mono tabular-nums">{moonAngle}°</span>
          </label>
          <input
            type="range"
            min={0}
            max={359}
            value={moonAngle}
            onChange={(e) => { setPlaying(false); setMoonAngle(Number(e.target.value)); }}
            className="w-full accent-[#0284C7]"
          />
        </div>
      </div>
    </div>
  );
}

function PhotosynthesisSim() {
  const [sunlight, setSunlight] = useState(75);
  const active = sunlight > 15;
  const speed = active ? Math.max(0.55, 2.2 - sunlight / 55) : 0;

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#F0FDF4] rounded-xl border border-emerald-200/80 p-4">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Photosynthesis xylem and phloem flow diagram">
          {/* Sun rays */}
          <circle cx="72" cy="54" r="28" fill="#FBBF24" opacity={0.35 + sunlight / 160} />
          {active && (
            <>
              <line x1="98" y1="68" x2="215" y2="122" stroke="#F59E0B" strokeWidth="3" className="animate-flow-dash" style={{ animationDuration: `${speed}s` }} />
              <line x1="88" y1="80" x2="205" y2="142" stroke="#F59E0B" strokeWidth="2.5" className="animate-flow-dash" style={{ animationDuration: `${speed}s` }} />
            </>
          )}

          {/* Leaf */}
          <path d="M180 130 Q260 55 375 110 Q320 205 180 130Z" fill="#10B981" stroke="#047857" strokeWidth="3" />
          <path d="M190 130 Q270 120 358 112" fill="none" stroke="#D1FAE5" strokeWidth="3" />

          {/* Stem Xylem (Water UP) & Phloem (Food DOWN) */}
          <line x1="252" y1="242" x2="252" y2="152" stroke="#0EA5E9" strokeWidth="5" className={active ? 'animate-flow-dash' : ''} style={{ animationDuration: `${speed}s` }} />
          <line x1="272" y1="152" x2="272" y2="242" stroke="#EAB308" strokeWidth="5" className={active ? 'animate-flow-dash' : ''} style={{ animationDuration: `${speed}s` }} />

          <text x="195" y="232" fill="#0369A1" fontSize="11" fontWeight="700">Xylem (Water ↑)</text>
          <text x="284" y="232" fill="#A16207" fontSize="11" fontWeight="700">Phloem (Food ↓)</text>

          {/* O2 output */}
          {active && (
            <g className="animate-float-slow">
              <circle cx="385" cy="70" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <text x="385" y="74" textAnchor="middle" fill="#0C4A6E" fontSize="10" fontWeight="700">O₂</text>
              <circle cx="418" cy="54" r="11" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <text x="418" y="58" textAnchor="middle" fill="#0C4A6E" fontSize="9" fontWeight="700">O₂</text>
            </g>
          )}

          {/* CO2 input */}
          <text x="425" y="138" fill="#475569" fontSize="12" fontWeight="700">← CO₂ enters stomata</text>
        </svg>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="text-xs font-medium text-slate-500">Rate of Photosynthesis</div>
          <div className="text-xl font-semibold text-emerald-700 mt-1 font-mono tabular-nums">
            {active ? `${Math.round(sunlight * 0.92)}% active` : 'Paused (No sunlight)'}
          </div>
          <p className="text-sm text-slate-600 mt-1 font-mono">
            CO₂ + H₂O → Glucose + O₂
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Sunlight Intensity: <span className="font-mono tabular-nums">{sunlight}%</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={sunlight}
            onChange={(e) => setSunlight(Number(e.target.value))}
            className="w-full accent-[#059669]"
          />
        </div>

        <button
          type="button"
          onClick={() => setSunlight(75)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Daylight
        </button>
      </div>
    </div>
  );
}

function FractionsAreaSim() {
  const [n1, setN1] = useState(2);
  const [d1, setD1] = useState(3);
  const [n2, setN2] = useState(3);
  const [d2, setD2] = useState(4);

  const rawNum = n1 * n2;
  const rawDen = d1 * d2;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(rawNum, rawDen);

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-5 flex items-center justify-center">
        <div
          className="grid gap-1 w-full max-w-[340px] aspect-square"
          style={{ gridTemplateColumns: `repeat(${d2}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${d1}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: d1 * d2 }).map((_, idx) => {
            const row = Math.floor(idx / d2);
            const col = idx % d2;
            const inRow = row < n1;
            const inCol = col < n2;
            let bg = 'bg-white border-slate-200';
            if (inRow && inCol) bg = 'bg-[#0284C7] border-[#0369A1] text-white';
            else if (inRow) bg = 'bg-amber-200/70 border-amber-300';
            else if (inCol) bg = 'bg-sky-200/60 border-sky-300';

            return (
              <div key={idx} className={`rounded-md border flex items-center justify-center text-xs font-mono font-semibold ${bg}`}>
                {inRow && inCol ? '✓' : ''}
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-sky-50 border border-sky-200/70">
          <div className="text-xs font-medium text-sky-700">Live Result</div>
          <div className="text-2xl font-mono font-semibold text-slate-900 mt-1 tabular-nums">
            {n1}/{d1} × {n2}/{d2} = {rawNum}/{rawDen}
            {g > 1 ? ` = ${rawNum / g}/${rawDen / g}` : ''}
          </div>
          <p className="text-xs text-slate-600 mt-1">Blue squares show overlapping area ({rawNum} out of {rawDen} equal parts).</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="text-xs font-medium text-slate-700">
            First Top: <span className="font-mono">{n1}</span>
            <input type="range" min={1} max={d1} value={n1} onChange={(e) => setN1(Number(e.target.value))} className="w-full accent-amber-500 mt-1" />
          </label>
          <label className="text-xs font-medium text-slate-700">
            First Bottom: <span className="font-mono">{d1}</span>
            <input type="range" min={2} max={6} value={d1} onChange={(e) => { const v = Number(e.target.value); setD1(v); if (n1 > v) setN1(v); }} className="w-full accent-amber-500 mt-1" />
          </label>
          <label className="text-xs font-medium text-slate-700">
            Second Top: <span className="font-mono">{n2}</span>
            <input type="range" min={1} max={d2} value={n2} onChange={(e) => setN2(Number(e.target.value))} className="w-full accent-[#0284C7] mt-1" />
          </label>
          <label className="text-xs font-medium text-slate-700">
            Second Bottom: <span className="font-mono">{d2}</span>
            <input type="range" min={2} max={6} value={d2} onChange={(e) => { const v = Number(e.target.value); setD2(v); if (n2 > v) setN2(v); }} className="w-full accent-[#0284C7] mt-1" />
          </label>
        </div>
      </div>
    </div>
  );
}

function WaterCycleSim() {
  const [heat, setHeat] = useState(70);
  const rainRate = Math.round(heat * 0.9);

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#EFF6FF] rounded-xl border border-sky-200/80 p-4 overflow-hidden">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Water cycle animation">
          <circle cx="72" cy="48" r="28" fill="#FBBF24" />
          {/* Mountains */}
          <polygon points="295,190 365,86 435,190" fill="#64748B" />
          <polygon points="365,86 385,115 345,115" fill="#F8FAFC" />
          {/* Sea & Land */}
          <rect x="0" y="190" width="260" height="70" fill="#0284C7" />
          <rect x="260" y="190" width="260" height="70" fill="#16A34A" />

          {/* Evaporation arrows */}
          <g className={heat > 10 ? 'animate-rise-heat' : ''}>
            <line x1="95" y1="184" x2="95" y2="115" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
            <line x1="145" y1="184" x2="145" y2="115" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Clouds */}
          <g fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5">
            <circle cx="290" cy="64" r="22" />
            <circle cx="322" cy="54" r="26" />
            <circle cx="352" cy="64" r="22" />
            <rect x="288" y="64" width="66" height="22" rx="11" stroke="none" />
          </g>

          {/* Raindrops */}
          {heat > 20 && (
            <g className="animate-rain-fall" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round">
              <line x1="296" y1="90" x2="292" y2="108" />
              <line x1="322" y1="96" x2="318" y2="114" />
              <line x1="348" y1="90" x2="344" y2="108" />
            </g>
          )}

          <text x="120" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">1. Evaporation</text>
          <text x="322" y="28" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">2. Condensation → 3. Rain</text>
          <text x="392" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">4. Groundwater &amp; Runoff</text>
        </svg>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="text-xs font-medium text-slate-500">Evaporation &amp; Rainfall Intensity</div>
          <div className="text-xl font-semibold text-sky-700 mt-1 font-mono tabular-nums">{rainRate}% monsoon flow</div>
          <p className="text-sm text-slate-600 mt-1">
            Sunlight warms oceans into water vapour; moist air rises, cools into clouds, falls as rain, and recharges rivers and aquifers.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Solar Heat: <span className="font-mono tabular-nums">{heat}%</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={heat}
            onChange={(e) => setHeat(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>
      </div>
    </div>
  );
}

function LightReflectionSim() {
  const [mode, setMode] = useState<'mirror' | 'prism'>('mirror');
  const [angle, setAngle] = useState(40);

  const rad = (angle * Math.PI) / 180;
  const cx = 260;
  const cy = 205;
  const len = 148;
  const incX = cx - Math.sin(rad) * len;
  const incY = cy - Math.cos(rad) * len;
  const refX = cx + Math.sin(rad) * len;
  const refY = cy - Math.cos(rad) * len;

  const spectrum = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#0EA5E9', '#6366F1', '#8B5CF6'];

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#0F172A] rounded-xl border border-slate-700/80 p-4 overflow-hidden">
        {mode === 'mirror' ? (
          <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Interactive mirror reflection diagram">
            {/* Mirror surface */}
            <rect x="70" y="205" width="380" height="12" rx="4" fill="#94A3B8" />
            <line x1="70" y1="205" x2="450" y2="205" stroke="#38BDF8" strokeWidth="4" />
            {/* Hatching */}
            {Array.from({ length: 19 }).map((_, i) => (
              <line key={i} x1={82 + i * 20} y1="217" x2={72 + i * 20} y2="232" stroke="#475569" strokeWidth="2" />
            ))}
            {/* Normal line */}
            <line x1={cx} y1={42} x2={cx} y2={cy} stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />
            <text x={cx} y={32} textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="600">Normal (90°)</text>

            {/* Angle arcs */}
            <text x={cx - Math.sin(rad / 2) * 58 - 6} y={cy - Math.cos(rad / 2) * 58} textAnchor="end" fill="#FDE047" fontSize="13" fontWeight="700">
              ∠i = {angle}°
            </text>
            <text x={cx + Math.sin(rad / 2) * 58 + 6} y={cy - Math.cos(rad / 2) * 58} textAnchor="start" fill="#38BDF8" fontSize="13" fontWeight="700">
              ∠r = {angle}°
            </text>

            {/* Incident ray */}
            <line x1={incX} y1={incY} x2={cx} y2={cy} stroke="#FACC15" strokeWidth="4" strokeLinecap="round" className="animate-flow-dash" />
            <circle cx={incX} cy={incY} r="7" fill="#FEF08A" />
            {/* Reflected ray */}
            <line x1={cx} y1={cy} x2={refX} y2={refY} stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" className="animate-flow-dash" />
            <circle cx={cx} cy={cy} r="5" fill="#FFFFFF" />
            <text x="115" y="248" fill="#FDE047" fontSize="11" fontWeight="600">● Incident Ray</text>
            <text x="330" y="248" fill="#38BDF8" fontSize="11" fontWeight="600">● Reflected Ray</text>
          </svg>
        ) : (
          <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Interactive prism light dispersion rainbow diagram">
            {/* Incoming white beam */}
            <line x1="30" y1="146" x2="216" y2="128" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.96" />
            {/* Internal refracted fan inside glass prism */}
            {spectrum.map((col, idx) => (
              <line
                key={`in-${col}`}
                x1="216"
                y1="128"
                x2="288"
                y2={112 + idx * 7}
                stroke={col}
                strokeWidth="3.2"
                opacity="0.58"
              />
            ))}
            {/* Dispersed rainbow rays exiting prism */}
            {spectrum.map((col, idx) => (
              <g key={col}>
                <line
                  x1="288"
                  y1={112 + idx * 7}
                  x2="495"
                  y2={64 + idx * 25}
                  stroke={col}
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <line
                  x1="288"
                  y1={112 + idx * 7}
                  x2="495"
                  y2={64 + idx * 25}
                  stroke={col}
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.96"
                  className="animate-wave-shift"
                />
              </g>
            ))}
            {/* Glass prism */}
            <polygon points="260,52 178,195 342,195" fill="rgba(186,230,253,0.18)" stroke="#7DD3FC" strokeWidth="3" />
            <text x="90" y="120" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">White Sunlight</text>
            <text x="260" y="226" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="600">Glass Prism (Dispersion)</text>
            <text x="435" y="232" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="600">VIBGYOR Spectrum</text>
          </svg>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { sfx.playTap(); setMode('mirror'); }}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              mode === 'mirror' ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            Plane Mirror
          </button>
          <button
            type="button"
            onClick={() => { sfx.playTap(); setMode('prism'); }}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              mode === 'prism' ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            Prism Rainbow
          </button>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {mode === 'mirror' ? 'Law of Reflection' : 'White Light Splits Into 7 Colours'}
          </div>
          <div className="text-xl font-semibold text-sky-700 font-mono tabular-nums">
            {mode === 'mirror' ? `∠i (${angle}°) = ∠r (${angle}°)` : 'VIBGYOR'}
          </div>
          <p className="text-sm text-slate-600">
            {mode === 'mirror'
              ? 'The ray bounces off a smooth mirror at the exact same angle it arrives relative to the normal.'
              : 'Violet bends the most and Red bends the least, explaining how raindrops create rainbows!'}
          </p>
        </div>

        {mode === 'mirror' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Incident Angle (∠i): <span className="font-mono tabular-nums">{angle}°</span>
            </label>
            <input
              type="range"
              min={10}
              max={75}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-[#0284C7]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SoundWavesSim() {
  const [freq, setFreq] = useState(3);
  const [amp, setAmp] = useState(52);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      setPhase((p) => (p + 0.09) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const points: string[] = [];
  for (let x = 20; x <= 500; x += 4) {
    const t = (x - 20) / 480;
    const y = 130 + Math.sin(t * Math.PI * 2 * freq - phase) * amp;
    points.push(`${x},${y.toFixed(1)}`);
  }

  const hz = Math.round(180 + freq * 110);

  const playBeep = () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = hz;
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(Math.min(0.14, (amp / 80) * 0.14), ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.48);
  };

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
      <div className="bg-[#0F172A] rounded-xl border border-slate-700/80 p-4 overflow-hidden">
        <svg viewBox="0 0 520 260" className="w-full h-auto" role="img" aria-label="Animated sound wave oscilloscope">
          <line x1="20" y1="130" x2="500" y2="130" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="20" y1="40" x2="20" y2="220" stroke="#334155" strokeWidth="1.5" />
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points.join(' ')}
          />
          <polyline
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.16"
            points={points.join(' ')}
          />
          <text x="260" y="28" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="600">
            Pitch: {hz} Hz · {amp > 55 ? 'Loud' : amp > 30 ? 'Medium' : 'Soft'} Volume
          </text>
          <text x="260" y="242" textAnchor="middle" fill="#94A3B8" fontSize="11">
            More waves per second = Higher Frequency (Pitch) · Taller crest = Larger Amplitude (Loudness)
          </text>
        </svg>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer flex-1"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={playBeep}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] cursor-pointer flex-1"
          >
            <Volume2 className="w-4 h-4" /> Hear {hz} Hz
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Frequency (Pitch): <span className="font-mono tabular-nums">{hz} Hz</span>
          </label>
          <input
            type="range"
            min={1}
            max={8}
            step={0.5}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Amplitude (Loudness): <span className="font-mono tabular-nums">{amp}%</span>
          </label>
          <input
            type="range"
            min={14}
            max={78}
            value={amp}
            onChange={(e) => setAmp(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <button
          type="button"
          onClick={() => { setFreq(3); setAmp(52); setPlaying(true); }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Wave
        </button>
      </div>
    </div>
  );
}
