import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  ExternalLink,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  ExternalProviderKind,
  FlowNodeContract,
  SedeCode,
  SedeInfo,
  ServiceRowItem,
} from '../../contracts/flowchart.contract';
import { resolveNodePalette } from '../../data/node-palettes.data';
import { lookupCupsDescriptions } from '../../data/cups-directory.data';
import { CategoryIcon } from '../../shared/ui/CategoryIcon';

interface StudyOrbitShowcaseProps {
  readonly open: boolean;
  readonly node: FlowNodeContract;
  readonly breadcrumbs: readonly FlowNodeContract[];
  readonly stageTrailNodes: readonly FlowNodeContract[];
  readonly sedes: readonly SedeInfo[];
  readonly activeSede: SedeCode | null;
  readonly isBlueTheme: boolean;
  readonly isCompactViewport: boolean;
  readonly onToggleSede: (code: SedeCode) => void;
  readonly onClose: () => void;
  readonly onPopStage: () => void;
  readonly onSelectTrailIndex: (index: number) => void;
  readonly onNavigateBreadcrumb: (nodeId: string) => void;
  readonly onStepGuided: (direction: 1 | -1) => void;
}

const EXTERNAL_LABELS: Record<ExternalProviderKind, string> = {
  pet: 'Convenio PET CT Cúcuta',
  vir: 'Virtual',
  tel: 'Por teléfono',
  eme: 'Emermóvil',
  nd: 'Sede por definir',
};

function extractStudyItems(node: FlowNodeContract): ServiceRowItem[] {
  const result: ServiceRowItem[] = [];
  for (const block of node.detailBlocks) {
    if (block.kind === 'step' && block.serviceGroups) {
      for (const sg of block.serviceGroups) {
        result.push(...sg.items);
      }
    }
  }
  return result;
}

interface OrbitPlacement {
  readonly cx: number;
  readonly cy: number;
  readonly angle: number;
}

/**
 * Calcula posiciones orbitales alrededor del centro (0,0) adaptadas al tamaño
 * del contenedor y cantidad de estudios para evitar colisiones.
 */
function computeStudyOrbit(
  count: number,
  stageW: number,
  stageH: number,
): {
  readonly placements: readonly OrbitPlacement[];
  readonly cardW: number;
  readonly cardH: number;
  readonly hubSize: number;
} {
  const safeW = Math.max(680, stageW);
  const safeH = Math.max(460, stageH);

  const hubSize = count >= 12 ? 176 : 196;
  const cardW = count >= 13 ? 196 : count >= 9 ? 214 : 232;
  const cardH = count >= 13 ? 58 : 64;

  // Radios base que respetan el ancho/alto real de la pantalla dejando márgenes limpios
  const maxRx = Math.max(220, safeW / 2 - cardW / 2 - 28);
  const maxRy = Math.max(155, safeH / 2 - cardH / 2 - 24);

  if (count === 1) {
    return {
      placements: [{ cx: 0, cy: Math.min(maxRy, 170), angle: Math.PI / 2 }],
      cardW: 268,
      cardH: 72,
      hubSize: 204,
    };
  }

  if (count === 2) {
    const rx = Math.min(maxRx, 285);
    return {
      placements: [
        { cx: -rx, cy: 0, angle: Math.PI },
        { cx: rx, cy: 0, angle: 0 },
      ],
      cardW: 256,
      cardH: 72,
      hubSize: 200,
    };
  }

  if (count === 3) {
    const rx = Math.min(maxRx, 280);
    const ry = Math.min(maxRy, 185);
    const angles = [-Math.PI * 0.82, -Math.PI * 0.18, Math.PI * 0.5];
    return {
      placements: angles.map((angle) => ({
        cx: Math.cos(angle) * rx,
        cy: Math.sin(angle) * ry,
        angle,
      })),
      cardW: 244,
      cardH: 70,
      hubSize: 196,
    };
  }

  // Órbita elíptica completa alrededor del logo central:
  // Para > 11 estudios aplicamos ligero escalonado radial par/impar para aire extra
  const rx = Math.min(maxRx, count >= 12 ? 495 : 410);
  const ry = Math.min(maxRy, count >= 12 ? 268 : 236);
  const startAngle = -Math.PI / 2;

  const placements: OrbitPlacement[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = startAngle + (i * 2 * Math.PI) / count;
    const radialNudge =
      count >= 12 ? (i % 2 === 0 ? 1.0 : 0.84) : 1.0;

    placements.push({
      cx: Math.cos(angle) * rx * radialNudge,
      cy: Math.sin(angle) * ry * radialNudge,
      angle,
    });
  }

  return { placements, cardW, cardH, hubSize };
}

export function StudyOrbitShowcase({
  open,
  node,
  breadcrumbs,
  stageTrailNodes,
  sedes,
  activeSede,
  isBlueTheme,
  isCompactViewport,
  onToggleSede,
  onClose,
  onPopStage,
  onSelectTrailIndex,
  onNavigateBreadcrumb,
  onStepGuided,
}: StudyOrbitShowcaseProps) {
  const orbitAreaRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 1180, height: 600 });
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const palette = resolveNodePalette(node);
  const items = useMemo(() => extractStudyItems(node), [node]);

  // Al cambiar de grupo de estudios, enfocamos limpiamente el primero
  useEffect(() => {
    setSelectedIdx(items.length > 0 ? 0 : -1);
  }, [node.id, items.length]);

  useEffect(() => {
    if (!open) return;
    const el = orbitAreaRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, node.id]);

  const sedesMap = useMemo(() => {
    const map = new Map<SedeCode, SedeInfo>();
    for (const s of sedes) map.set(s.code, s);
    return map;
  }, [sedes]);

  const isInDerivation = stageTrailNodes.length > 1;
  const previousStageNode = isInDerivation
    ? stageTrailNodes[stageTrailNodes.length - 2]
    : null;

  const selectedItem =
    selectedIdx >= 0 && selectedIdx < items.length ? items[selectedIdx] : null;
  const selectedDescriptions = useMemo(
    () => (selectedItem ? lookupCupsDescriptions(selectedItem.cups) : []),
    [selectedItem],
  );

  const orbit = useMemo(
    () => computeStudyOrbit(items.length, stageSize.width, stageSize.height),
    [items.length, stageSize.width, stageSize.height],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          key={`study-orbit-${node.id}`}
          role="dialog"
          aria-modal="true"
          aria-label={`Estudios de ${node.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className={`fixed inset-0 z-50 flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)] ${
            isBlueTheme ? 'bg-[#071e3a]' : 'bg-white'
          }`}
          style={{
            backgroundImage: isBlueTheme
              ? `radial-gradient(circle at 50% 48%, ${palette.accent}2e 0%, #071e3a 58%, #05162c 100%)`
              : `radial-gradient(circle at 50% 46%, #ffffff 0%, ${palette.accentSoft} 58%, #f4f8fd 100%)`,
          }}
        >
          {/* Barra superior flotante transparente: pestañas/ruta + sedes + cerrar */}
          <header className="relative z-30 flex shrink-0 flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-2 sm:px-6 sm:pt-4">
            {/* Izquierda: retorno coherente o breadcrumbs */}
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {isInDerivation && previousStageNode ? (
                <div className="flex min-w-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={onPopStage}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-[1.03]"
                    style={{
                      background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                    }}
                    title={`Volver a ${previousStageNode.title} (Backspace)`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="max-w-[175px] truncate sm:max-w-[240px]">
                      Volver a {previousStageNode.title}
                    </span>
                  </button>

                  <nav
                    aria-label="Pestañas abiertas"
                    className="no-scrollbar hidden items-center gap-1 overflow-x-auto rounded-full border border-white/30 bg-white/80 px-2.5 py-1 text-[11px] backdrop-blur-md md:flex"
                  >
                    {stageTrailNodes.map((tab, idx) => {
                      const isLast = idx === stageTrailNodes.length - 1;
                      return (
                        <span
                          key={`${tab.id}-${idx}`}
                          className="inline-flex shrink-0 items-center gap-1"
                        >
                          {idx > 0 && (
                            <ChevronRight className="h-3 w-3 text-slate-400" />
                          )}
                          <button
                            type="button"
                            onClick={() => onSelectTrailIndex(idx)}
                            className={`cursor-pointer rounded-full px-2 py-0.5 font-bold transition-colors ${
                              isLast
                                ? 'text-white'
                                : 'text-slate-600 hover:bg-slate-100'
                            }`}
                            style={
                              isLast
                                ? { backgroundColor: palette.accent }
                                : undefined
                            }
                          >
                            {tab.title}
                          </button>
                        </span>
                      );
                    })}
                  </nav>
                </div>
              ) : (
                <nav
                  aria-label="Ruta actual"
                  className={`no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border px-3 py-1.5 text-[11px] whitespace-nowrap backdrop-blur-md sm:text-xs ${
                    isBlueTheme
                      ? 'border-white/20 bg-white/10 text-blue-100'
                      : 'border-white/85 bg-white/85 text-slate-600 shadow-xs'
                  }`}
                >
                  {breadcrumbs.map((crumb, idx) => {
                    const isLast = idx === breadcrumbs.length - 1;
                    return (
                      <span
                        key={crumb.id}
                        className="inline-flex shrink-0 items-center gap-1"
                      >
                        {idx > 0 && (
                          <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                        )}
                        <button
                          type="button"
                          onClick={() => onNavigateBreadcrumb(crumb.id)}
                          className={`cursor-pointer rounded-full px-2 py-0.5 font-semibold transition-colors ${
                            isLast
                              ? 'font-extrabold text-white'
                              : isBlueTheme
                                ? 'hover:bg-white/15 hover:text-white'
                                : 'hover:bg-slate-100 hover:text-slate-900'
                          }`}
                          style={
                            isLast
                              ? { backgroundColor: palette.accent }
                              : undefined
                          }
                        >
                          {crumb.title}
                        </button>
                      </span>
                    );
                  })}
                </nav>
              )}
            </div>

            {/* Derecha: filtro de sedes + anterior/siguiente + volver al mapa */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div
                className={`hidden items-center gap-1 rounded-full border p-1 backdrop-blur-md lg:flex ${
                  isBlueTheme
                    ? 'border-white/20 bg-white/10'
                    : 'border-white/85 bg-white/85 shadow-xs'
                }`}
              >
                {sedes.map((sede) => {
                  const isSel = activeSede === sede.code;
                  return (
                    <button
                      key={sede.code}
                      type="button"
                      onClick={() => onToggleSede(sede.code)}
                      aria-pressed={isSel}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all"
                      style={
                        isSel
                          ? { backgroundColor: sede.color, color: '#ffffff' }
                          : isBlueTheme
                            ? { color: 'rgba(255,255,255,0.88)' }
                            : { color: sede.color }
                      }
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: isSel ? '#ffffff' : sede.color,
                        }}
                      />
                      {sede.shortName}
                    </button>
                  );
                })}
              </div>

              {!isInDerivation && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onStepGuided(-1)}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                      isBlueTheme
                        ? 'border-white/25 bg-white/12 text-white hover:bg-white/25'
                        : 'border-white/90 bg-white/90 text-slate-700 shadow-xs hover:bg-white'
                    }`}
                    title="Estudio anterior (←)"
                    aria-label="Anterior"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onStepGuided(1)}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                      isBlueTheme
                        ? 'border-white/25 bg-white/12 text-white hover:bg-white/25'
                        : 'border-white/90 bg-white/90 text-slate-700 shadow-xs hover:bg-white'
                    }`}
                    title="Siguiente estudio (→)"
                    aria-label="Siguiente"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                }}
                aria-label="Volver al mapa"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Volver al mapa</span>
              </button>
            </div>
          </header>

          {/* ESCENARIO CENTRAL ORBITAL (Escritorio: círculo real alrededor del logo · Móvil: logo arriba + tarjeticas animadas) */}
          {isCompactViewport ? (
            <div className="slim-scroll flex-1 overflow-y-auto px-3.5 pt-2 pb-4">
              {/* Medallón circular del grupo en móvil */}
              <div className="flex flex-col items-center py-3 text-center">
                <motion.div
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full text-white shadow-xl"
                  style={{
                    background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                    boxShadow: `0 20px 44px -12px ${palette.glow}`,
                  }}
                >
                  <CategoryIcon icon={node.icon} className="h-10 w-10 text-white" />
                  <span className="mt-1 rounded-full bg-white/22 px-2 py-0.5 text-[10px] font-extrabold">
                    {items.length} {items.length === 1 ? 'estudio' : 'estudios'}
                  </span>
                </motion.div>
                <h2
                  className={`font-display mt-3 text-xl font-extrabold ${
                    isBlueTheme ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {node.title}
                </h2>
                <p
                  className={`mt-0.5 text-xs ${
                    isBlueTheme ? 'text-blue-100/80' : 'text-slate-500'
                  }`}
                >
                  Toca cualquier tarjetica para ver su CUPS oficial
                </p>
              </div>

              {/* Grilla táctil animada de tarjeticas en móvil */}
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {items.map((item, idx) => {
                  const isSel = idx === selectedIdx;
                  const matchesSede =
                    !activeSede || item.sedes.includes(activeSede);
                  return (
                    <motion.button
                      key={`${item.name}-${idx}`}
                      type="button"
                      initial={{ opacity: 0, scale: 0.85, y: 14 }}
                      animate={{
                        opacity: matchesSede ? 1 : 0.3,
                        scale: 1,
                        y: 0,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 280,
                        damping: 24,
                        delay: Math.min(idx * 0.03, 0.25),
                      }}
                      onClick={() => setSelectedIdx(idx)}
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all ${
                        isSel
                          ? 'border-transparent text-white shadow-lg'
                          : isBlueTheme
                            ? 'border-white/20 bg-white/10 text-white'
                            : 'border-white bg-white/95 text-slate-900 shadow-xs'
                      }`}
                      style={
                        isSel
                          ? {
                              background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                            }
                          : undefined
                      }
                    >
                      <span className="font-display line-clamp-2 text-xs leading-snug font-extrabold">
                        {item.name}
                      </span>
                      <span
                        className={`font-mono-code mt-2 inline-flex w-fit rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isSel ? 'bg-white/22 text-white' : ''
                        }`}
                        style={
                          isSel
                            ? undefined
                            : {
                                backgroundColor: palette.badgeBg,
                                color: palette.badgeText,
                              }
                        }
                      >
                        {item.cups}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              ref={orbitAreaRef}
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden"
            >
              {/* Anillos orbitales decorativos suaves */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-full border border-dashed"
                  style={{
                    width: Math.min(stageSize.width * 0.72, 920),
                    height: Math.min(stageSize.height * 0.84, 520),
                    borderColor: isBlueTheme
                      ? 'rgba(255, 255, 255, 0.16)'
                      : palette.border,
                  }}
                />
              </div>

              {/* Capa SVG de rayos radiales conectando el círculo central con cada tarjetica */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <g
                  transform={`translate(${stageSize.width / 2}, ${stageSize.height / 2})`}
                >
                  {orbit.placements.map((pos, idx) => {
                    const isSel = idx === selectedIdx;
                    const item = items[idx];
                    const matchesSede =
                      !activeSede || (item && item.sedes.includes(activeSede));
                    const hubR = orbit.hubSize / 2;
                    const sx = Math.cos(pos.angle) * hubR;
                    const sy = Math.sin(pos.angle) * hubR;
                    const tx = pos.cx;
                    const ty = pos.cy;
                    const mx = (sx + tx) * 0.5 + (ty - sy) * 0.06;
                    const my = (sy + ty) * 0.5 - (tx - sx) * 0.06;
                    const d = `M ${sx} ${sy} Q ${mx} ${my} ${tx} ${ty}`;

                    return (
                      <g key={`ray-${idx}`} opacity={matchesSede ? 1 : 0.18}>
                        <motion.path
                          d={d}
                          fill="none"
                          stroke={
                            isSel
                              ? isBlueTheme
                                ? '#ffffff'
                                : palette.accent
                              : isBlueTheme
                                ? 'rgba(255,255,255,0.22)'
                                : palette.border
                          }
                          strokeWidth={isSel ? 3 : 1.6}
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: isSel ? 1 : 0.72 }}
                          transition={{
                            duration: 0.45,
                            delay: Math.min(idx * 0.025, 0.25),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                        {isSel && (
                          <path
                            d={d}
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeDasharray="6 42"
                            className="edge-flow-pulse"
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* CÍRCULO CENTRAL CON EL LOGO DEL GRUPO DE ESTUDIOS */}
              <motion.div
                initial={{ scale: 0.55, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 22,
                }}
                style={{
                  width: orbit.hubSize,
                  height: orbit.hubSize,
                }}
                className="relative z-20 flex items-center justify-center"
              >
                {/* Ondas concéntricas animadas del color del grupo */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    scale: [1.06, 1.24, 1.06],
                    opacity: [0.42, 0.12, 0.42],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2"
                  style={{
                    borderColor: isBlueTheme ? '#ffffff' : palette.accent,
                  }}
                />
                <motion.div
                  aria-hidden="true"
                  animate={{
                    scale: [1.18, 1.42, 1.18],
                    opacity: [0.26, 0.05, 0.26],
                  }}
                  transition={{
                    duration: 3.4,
                    delay: 0.7,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full border"
                  style={{
                    borderColor: isBlueTheme ? '#ffffff' : palette.accent,
                  }}
                />

                {/* Medallón circular central */}
                <div
                  className="relative flex h-full w-full flex-col items-center justify-center rounded-full border-4 border-white/85 px-4 text-center text-white shadow-2xl"
                  style={{
                    background: `linear-gradient(145deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
                    boxShadow: `0 26px 64px -14px ${palette.glow}, inset 0 2px 0 rgba(255,255,255,0.35)`,
                  }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/22 shadow-inner backdrop-blur-xs">
                    <CategoryIcon
                      icon={node.icon}
                      className="h-8 w-8 text-white"
                      strokeWidth={2.1}
                    />
                  </div>
                  <h2 className="font-display mt-2 line-clamp-2 text-sm leading-tight font-extrabold tracking-tight">
                    {node.title}
                  </h2>
                  <span className="mt-1.5 rounded-full bg-white/22 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase">
                    {items.length} {items.length === 1 ? 'estudio' : 'estudios'}
                  </span>
                </div>
              </motion.div>

              {/* TARJETICAS DE ESTUDIOS BROTANDO EN CÍRCULO ALREDEDOR DEL LOGO */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {items.map((item, idx) => {
                  const pos = orbit.placements[idx];
                  if (!pos) return null;
                  const isSel = idx === selectedIdx;
                  const matchesSede =
                    !activeSede || item.sedes.includes(activeSede);

                  return (
                    <motion.button
                      key={`${item.name}-${idx}`}
                      type="button"
                      initial={{ opacity: 0, scale: 0.35, x: 0, y: 0 }}
                      animate={{
                        opacity: matchesSede ? 1 : 0.25,
                        scale: isSel ? 1.07 : 1,
                        x: pos.cx,
                        y: pos.cy,
                      }}
                      whileHover={{ scale: isSel ? 1.09 : 1.05, y: pos.cy - 3 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{
                        type: 'spring',
                        stiffness: 235,
                        damping: 22,
                        mass: 0.85,
                        delay: Math.min(idx * 0.032, 0.38),
                      }}
                      onClick={() => setSelectedIdx(idx)}
                      style={{
                        width: orbit.cardW,
                        minHeight: orbit.cardH,
                        ...(isSel
                          ? {
                              background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                              borderColor: '#ffffff',
                              boxShadow: `0 18px 36px -10px ${palette.glow}, 0 0 0 2px rgba(255,255,255,0.65)`,
                            }
                          : {
                              borderColor: isBlueTheme
                                ? 'rgba(255, 255, 255, 0.28)'
                                : palette.border,
                            }),
                      }}
                      className={`pointer-events-auto absolute flex cursor-pointer items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2 text-left transition-colors ${
                        isSel
                          ? 'z-30 text-white'
                          : isBlueTheme
                            ? 'z-10 bg-[#0a2f5b]/88 text-white shadow-lg backdrop-blur-md hover:bg-[#0e3e77]'
                            : 'z-10 bg-white/95 text-slate-900 shadow-md backdrop-blur-md hover:bg-white'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-display line-clamp-2 block text-[12px] leading-tight font-extrabold">
                          {item.name}
                        </span>
                        <div className="mt-1 flex items-center gap-1">
                          {item.sedes.map((code) => {
                            const s = sedesMap.get(code);
                            if (!s) return null;
                            return (
                              <span
                                key={code}
                                title={`Sede ${s.name}`}
                                className="h-2 w-2 rounded-full ring-1 ring-white/80"
                                style={{
                                  backgroundColor: isSel ? '#ffffff' : s.color,
                                }}
                              />
                            );
                          })}
                          <span
                            className={`font-mono-code ml-0.5 text-[10px] font-bold ${
                              isSel
                                ? 'text-white/90'
                                : isBlueTheme
                                  ? 'text-sky-200'
                                  : ''
                            }`}
                            style={
                              isSel || isBlueTheme
                                ? undefined
                                : { color: palette.accent }
                            }
                          >
                            {item.cups}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          isSel
                            ? 'bg-white/24 text-white'
                            : isBlueTheme
                              ? 'bg-white/14 text-white'
                              : ''
                        }`}
                        style={
                          isSel || isBlueTheme
                            ? undefined
                            : {
                                backgroundColor: palette.accentSoft,
                                color: palette.accent,
                              }
                        }
                      >
                        <Sparkles className="h-3 w-3" />
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TARJETA INFERIOR DE DETALLE OFICIAL DEL ESTUDIO SELECCIONADO */}
          <AnimatePresence mode="wait">
            {selectedItem && (
              <motion.footer
                key={`detail-${selectedItem.name}-${selectedIdx}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-30 mx-auto w-full max-w-5xl shrink-0 px-3 pb-3 sm:px-6 sm:pb-4"
              >
                <div
                  className="flex flex-col gap-3 rounded-3xl border-2 bg-white/96 p-4 shadow-xl backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4"
                  style={{
                    borderColor: palette.accent,
                    boxShadow: `0 20px 44px -18px ${palette.glow}`,
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono-code rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-white"
                        style={{
                          background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                        }}
                      >
                        CUPS {selectedItem.cups}
                      </span>
                      <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
                        {selectedItem.name}
                      </h3>
                      {selectedItem.note && (
                        <span className="text-xs font-medium text-slate-500">
                          ({selectedItem.note})
                        </span>
                      )}
                    </div>

                    {selectedDescriptions.length > 0 ? (
                      <div className="mt-1.5 flex items-start gap-2 text-xs text-slate-600 sm:text-[13px]">
                        <BookOpen
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: palette.accent }}
                        />
                        <p className="leading-snug">
                          <span
                            className="font-bold"
                            style={{ color: palette.accent }}
                          >
                            Res. 2706 de 2025:{' '}
                          </span>
                          {selectedDescriptions
                            .map((d) => `${d.code} — ${d.description}`)
                            .join(' · ')}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-1 text-xs text-slate-500">
                        Código CUPS de referencia: {selectedItem.cups}.
                      </p>
                    )}
                  </div>

                  {/* Sedes y enlace a portafolio */}
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      Sedes:
                    </span>
                    {selectedItem.sedes.length > 0 ? (
                      selectedItem.sedes.map((code) => {
                        const s = sedesMap.get(code);
                        if (!s) return null;
                        return (
                          <span
                            key={code}
                            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                            style={{
                              backgroundColor: s.softBg,
                              color: s.color,
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: s.color }}
                            />
                            {s.shortName}
                          </span>
                        );
                      })
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                        {selectedItem.externalKind
                          ? EXTERNAL_LABELS[selectedItem.externalKind]
                          : 'Sede por definir'}
                      </span>
                    )}

                    {node.externalPortfolioUrl && (
                      <a
                        href={node.externalPortfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors hover:bg-slate-50"
                        style={{
                          borderColor: palette.border,
                          color: palette.accent,
                        }}
                      >
                        <span>Portafolio</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.footer>
            )}
          </AnimatePresence>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

