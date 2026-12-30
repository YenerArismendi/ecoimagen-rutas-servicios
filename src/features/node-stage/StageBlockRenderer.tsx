import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Flag,
  GitFork,
  PhoneCall,
  Siren,
  Sparkles,
} from 'lucide-react';
import type {
  FlowDetailBlock,
  LifeCourseStage,
  RiskSemaphoreLevel,
  RouteJumpLink,
  SedeCode,
  SedeInfo,
} from '../../contracts/flowchart.contract';
import { ServiceRowList } from './ServiceRowList';

interface StageBlockRendererProps {
  readonly blocks: readonly FlowDetailBlock[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly onNavigateToNode: (nodeId: string) => void;
  readonly nested?: boolean;
}

function FlowArrowConnector() {
  return (
    <div
      aria-hidden="true"
      className="my-1 flex justify-center py-0.5 text-[#6b9fd6]"
    >
      <div className="flex flex-col items-center">
        <div className="h-4 w-0.5 rounded-full bg-gradient-to-b from-[#6b9fd6]/40 to-[#0b5cab]" />
        <ArrowDown className="-mt-1 h-4 w-4 text-[#0b5cab]" />
      </div>
    </div>
  );
}

function JumpLinkGrid({
  items,
  onNavigateToNode,
}: {
  readonly items: readonly RouteJumpLink[];
  readonly onNavigateToNode: (nodeId: string) => void;
}) {
  return (
    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
      {items.map((link) => (
        <button
          key={`${link.targetNodeId}-${link.label}`}
          type="button"
          onClick={() => onNavigateToNode(link.targetNodeId)}
          className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#0b5cab]/25 bg-white px-4 py-3 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0b5cab] hover:bg-[#0a3362] hover:text-white hover:shadow-md"
        >
          <div className="min-w-0">
            <span className="font-display block truncate text-[13.5px] font-bold">
              {link.label}
            </span>
            {link.subtitle && (
              <span className="mt-0.5 block truncate text-[11.5px] text-slate-500 transition-colors group-hover:text-blue-100">
                {link.subtitle}
              </span>
            )}
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#0b5cab] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" />
        </button>
      ))}
    </div>
  );
}

function InteractiveDecisionBlock({
  question,
  helperNote,
  outcomes,
}: {
  readonly question: string;
  readonly helperNote?: string;
  readonly outcomes: readonly {
    readonly id: string;
    readonly label: string;
    readonly tone: 'ok' | 'urgent' | 'warning';
    readonly title: string;
    readonly description: string;
    readonly extraNote?: string;
  }[];
}) {
  const [pickedId, setPickedId] = useState<string | null>(null);

  const toneStyles = {
    ok: {
      border: 'border-[#1b6b45]/40',
      activeBorder: 'border-[#1b6b45] ring-2 ring-[#1b6b45]/25',
      bg: 'bg-[#e5f4ec]/80',
      title: 'text-[#1b6b45]',
      pill: 'bg-[#1b6b45] text-white',
    },
    urgent: {
      border: 'border-[#b0251c]/40',
      activeBorder: 'border-[#b0251c] ring-2 ring-[#b0251c]/25',
      bg: 'bg-[#fcebe9]/85',
      title: 'text-[#b0251c]',
      pill: 'bg-[#b0251c] text-white',
    },
    warning: {
      border: 'border-[#955000]/40',
      activeBorder: 'border-[#955000] ring-2 ring-[#955000]/25',
      bg: 'bg-[#fbf1e2]/90',
      title: 'text-[#955000]',
      pill: 'bg-[#955000] text-white',
    },
  } as const;

  return (
    <div className="rounded-3xl border border-[#0b5cab]/20 bg-gradient-to-b from-[#f4f8fe] to-white p-4 sm:p-5">
      {/* Cabecera estilo rombo de decisión */}
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#0a3362] px-5 py-2.5 text-white shadow-md">
          <GitFork className="h-4 w-4 text-sky-300" />
          <span className="font-display text-sm font-bold sm:text-[15px]">
            {question}
          </span>
        </div>
        {helperNote && (
          <p className="mt-2 text-xs text-slate-500">{helperNote}</p>
        )}
      </div>

      {/* Bifurcación interactiva */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {outcomes.map((outcome) => {
          const style = toneStyles[outcome.tone];
          const isPicked = pickedId === outcome.id;
          const isDimmed = pickedId !== null && !isPicked;

          return (
            <motion.button
              key={outcome.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setPickedId(isPicked ? null : outcome.id)}
              className={`cursor-pointer rounded-2xl border-2 p-4 text-left transition-all duration-250 ${
                style.bg
              } ${isPicked ? style.activeBorder : style.border} ${
                isDimmed ? 'opacity-45' : 'opacity-100 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className={`font-display text-[15px] font-bold ${style.title}`}>
                  {outcome.title}
                </h4>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition-all ${
                    isPicked
                      ? style.pill
                      : 'bg-white/80 text-slate-500'
                  }`}
                >
                  {isPicked ? 'Seleccionado' : 'Destacar'}
                </span>
              </div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-700">
                {outcome.description}
              </p>
              {outcome.extraNote && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                  <span>{outcome.extraNote}</span>
                </p>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function InteractiveLifeCoursesBlock({
  intro,
  stages,
  sedesMap,
  activeSede,
}: {
  readonly intro: string;
  readonly stages: readonly LifeCourseStage[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = stages[selectedIndex] ?? stages[0];

  return (
    <div className="rounded-3xl border border-[#0b5cab]/20 bg-white p-4 shadow-xs sm:p-5">
      <p className="text-[13.5px] text-slate-600">{intro}</p>

      {/* Selector animado de los 6 cursos de vida */}
      <div
        role="tablist"
        aria-label="Curso de vida"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {stages.map((stage, idx) => {
          const isActive = idx === selectedIndex;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIndex(idx)}
              className={`relative cursor-pointer overflow-hidden rounded-2xl border px-3 py-2.5 text-left transition-colors ${
                isActive
                  ? 'border-[#0a3362] text-white shadow-md'
                  : 'border-slate-200/80 bg-[#f1f6fc] text-[#0b2a4d] hover:border-[#0b5cab]/40 hover:bg-[#dfecfa]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="lifeCourseTabHighlight"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 bg-gradient-to-br from-[#0a3362] to-[#0b5cab]"
                />
              )}
              <div className="relative z-10">
                <span className="font-display block text-[12.5px] leading-tight font-bold">
                  {stage.name}
                </span>
                <span
                  className={`mt-1 block text-[11px] ${
                    isActive ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {stage.ageRange}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Panel animado del curso de vida seleccionado */}
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 rounded-2xl border-2 border-[#0a3362]/15 bg-[#f8fbff] p-4 sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
              <h4 className="font-display text-base font-extrabold text-[#0a3362]">
                {current.name}
              </h4>
              <span className="rounded-full bg-[#dfecfa] px-3 py-1 text-xs font-semibold text-[#0a3362]">
                {current.fullRange ?? current.ageRange}
              </span>
            </div>

            <div className="space-y-4">
              {current.groups.map((group, idx) => (
                <div key={`${group.title ?? 'g'}-${idx}`}>
                  {group.title && (
                    <h5 className="mb-1.5 text-xs font-bold tracking-wider text-[#0b5cab] uppercase">
                      {group.title}
                    </h5>
                  )}
                  <ServiceRowList
                    items={group.items}
                    sedesMap={sedesMap}
                    activeSede={activeSede}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InteractiveRiskSemaphoreBlock({
  title,
  helperNote,
  levels,
  sedesMap,
  activeSede,
  onNavigateToNode,
}: {
  readonly title: string;
  readonly helperNote?: string;
  readonly levels: readonly RiskSemaphoreLevel[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly onNavigateToNode: (nodeId: string) => void;
}) {
  const [openId, setOpenId] = useState<string>(levels[0]?.id ?? '');

  const semaphoreStyles = {
    high: {
      dot: '#d3261b',
      border: '#b0251c',
      soft: '#fcebe9',
      text: '#b0251c',
    },
    moderate: {
      dot: '#f7bd12',
      border: '#8a6100',
      soft: '#fdf0c4',
      text: '#8a6100',
    },
    low: {
      dot: '#2a9d5c',
      border: '#1b6b45',
      soft: '#e5f4ec',
      text: '#1b6b45',
    },
  } as const;

  return (
    <div className="rounded-3xl border border-[#0b5cab]/20 bg-gradient-to-b from-[#f4f8fe] to-white p-4 sm:p-5">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#0a3362] px-5 py-2 text-sm font-bold text-white shadow-sm">
          <Sparkles className="h-4 w-4 text-amber-300" />
          {title}
        </span>
        {helperNote && (
          <p className="mt-2 text-xs text-slate-500">{helperNote}</p>
        )}
      </div>

      <div className="mt-4 space-y-2.5">
        {levels.map((level) => {
          const style = semaphoreStyles[level.tone];
          const isOpen = openId === level.id;

          return (
            <div
              key={level.id}
              className="overflow-hidden rounded-2xl border-2 bg-white transition-shadow duration-200"
              style={{
                borderColor: isOpen ? style.border : `${style.border}55`,
                boxShadow: isOpen
                  ? `0 14px 32px -14px ${style.border}45`
                  : undefined,
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : level.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors"
                style={{ backgroundColor: style.soft }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-5 w-5 shrink-0 rounded-full ring-2 ring-white"
                    style={{
                      backgroundColor: style.dot,
                      boxShadow: `0 0 0 3px ${style.border}44`,
                    }}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-display text-[15px] font-extrabold"
                        style={{ color: style.text }}
                      >
                        {level.title}
                      </span>
                      {level.goalBadge && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                          style={{ backgroundColor: style.border }}
                        >
                          {level.goalBadge}
                        </span>
                      )}
                    </div>
                    <span className="block text-xs font-medium text-slate-600">
                      {level.subtitle}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  style={{ color: style.text }}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 p-4 sm:p-5">
                      {/* Criterios */}
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-3.5">
                        <h5 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                          Quiénes clasifican aquí
                        </h5>
                        {level.criteriaIntro && (
                          <p className="mt-1 text-xs text-slate-600">
                            {level.criteriaIntro}
                          </p>
                        )}
                        <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {level.criteria.map((c) => (
                            <li
                              key={c}
                              className="flex items-start gap-2 text-[13px] text-slate-700"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                style={{ color: style.border }}
                              />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Seguimiento */}
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                        <h5 className="text-xs font-bold tracking-wider text-[#0b5cab] uppercase">
                          Seguimiento y controles
                        </h5>
                        <p className="mt-1.5 text-[13.5px] font-medium text-slate-700">
                          {level.followUpText}
                        </p>
                        <div className="mt-2">
                          <ServiceRowList
                            items={level.controls}
                            sedesMap={sedesMap}
                            activeSede={activeSede}
                          />
                        </div>

                        {level.followUpExams && level.followUpExams.length > 0 && (
                          <div className="mt-3 border-t border-slate-200/70 pt-3">
                            <h6 className="mb-1 text-[11.5px] font-bold tracking-wider text-slate-500 uppercase">
                              Exámenes de seguimiento
                            </h6>
                            <ServiceRowList
                              items={level.followUpExams}
                              sedesMap={sedesMap}
                              activeSede={activeSede}
                            />
                            {level.followUpExtraNote && (
                              <p className="mt-2 text-xs text-slate-500">
                                {level.followUpExtraNote}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Ampliación y especialistas */}
                      {(level.extendedStudies || level.specialists || level.links) && (
                        <div className="rounded-2xl border border-slate-200/80 bg-[#f8fbff] p-3.5">
                          <h5 className="text-xs font-bold tracking-wider text-[#0a3362] uppercase">
                            {level.extendedStudiesTitle ?? 'Si se requiere'}
                          </h5>
                          {level.extendedStudies && (
                            <div className="mt-2">
                              <ServiceRowList
                                items={level.extendedStudies}
                                sedesMap={sedesMap}
                                activeSede={activeSede}
                              />
                            </div>
                          )}
                          {level.specialists && (
                            <div className="mt-3">
                              <h6 className="mb-1 text-[11.5px] font-bold tracking-wider text-slate-500 uppercase">
                                Valoración por especialista
                              </h6>
                              <ServiceRowList
                                items={level.specialists}
                                sedesMap={sedesMap}
                                activeSede={activeSede}
                              />
                            </div>
                          )}
                          {level.links && level.links.length > 0 && (
                            <JumpLinkGrid
                              items={level.links}
                              onNavigateToNode={onNavigateToNode}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InteractiveAccordionModules({
  title,
  modules,
  sedesMap,
  activeSede,
  onNavigateToNode,
}: {
  readonly title?: string;
  readonly modules: readonly {
    readonly id: string;
    readonly badge?: string;
    readonly title: string;
    readonly subtitle: string;
    readonly blocks: readonly FlowDetailBlock[];
  }[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly onNavigateToNode: (nodeId: string) => void;
}) {
  const [openId, setOpenId] = useState<string>(modules[0]?.id ?? '');

  return (
    <div className="space-y-3">
      {title && (
        <h4 className="font-display text-sm font-bold text-[#0a3362]">
          {title}
        </h4>
      )}

      <div className="space-y-2.5">
        {modules.map((mod) => {
          const isOpen = openId === mod.id;
          return (
            <div
              key={mod.id}
              className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                isOpen
                  ? 'border-[#0b5cab] bg-white shadow-md'
                  : 'border-slate-200/85 bg-white/90 hover:border-[#0b5cab]/45'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : mod.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                  isOpen ? 'bg-[#dfecfa]/75' : 'hover:bg-[#f1f6fc]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-bold text-[#0a3362]">
                      {mod.title}
                    </span>
                    {mod.badge && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0b5cab] ring-1 ring-[#0b5cab]/20">
                        {mod.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {mod.subtitle}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#0b5cab] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-200/70 p-4">
                      <StageBlockRenderer
                        blocks={mod.blocks}
                        sedesMap={sedesMap}
                        activeSede={activeSede}
                        onNavigateToNode={onNavigateToNode}
                        nested
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StageBlockRenderer({
  blocks,
  sedesMap,
  activeSede,
  onNavigateToNode,
  nested = false,
}: StageBlockRendererProps) {
  return (
    <div className="space-y-2">
      {blocks.map((block, index) => {
        const showConnector =
          index > 0 &&
          block.kind !== 'notice' &&
          blocks[index - 1]?.kind !== 'notice' &&
          block.kind !== 'links' &&
          block.kind !== 'urgentOutcome';

        return (
          <motion.div
            key={`${block.kind}-${index}`}
            initial={nested ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.32,
              delay: nested ? 0 : Math.min(index * 0.055, 0.35),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {showConnector && <FlowArrowConnector />}

            {block.kind === 'emergency' && (
              <div className="relative overflow-hidden rounded-2xl border border-[#b0251c]/30 bg-gradient-to-r from-[#b0251c] to-[#c92a2a] p-4 text-white shadow-md">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
                    <Siren className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-display text-[15px] font-extrabold">
                      {block.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-red-50">
                      {block.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {block.kind === 'notice' && (
              <p
                className={`py-1 text-center text-xs font-semibold ${
                  block.tone === 'urgent'
                    ? 'text-[#b0251c]'
                    : block.tone === 'brand'
                      ? 'text-[#0b5cab]'
                      : 'text-slate-500'
                }`}
              >
                {block.text}
              </p>
            )}

            {block.kind === 'milestone' && (
              <div className="my-2 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0a3362] to-[#0b5cab] px-6 py-2.5 text-white shadow-md">
                  <Flag className="h-4 w-4 text-sky-300" />
                  <span className="font-display text-sm font-extrabold tracking-wide">
                    {block.title}
                  </span>
                </div>
                {block.subtitle && (
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    {block.subtitle}
                  </p>
                )}
              </div>
            )}

            {block.kind === 'step' && (
              <div
                className={`rounded-2xl border p-4 sm:p-5 ${
                  block.variant === 'preconception'
                    ? 'border-dashed border-[#0b5cab]/55 bg-white'
                    : block.variant === 'extra'
                      ? 'border-[#0b5cab]/20 bg-[#f4f8fe]'
                      : 'border-slate-200/85 bg-white shadow-xs'
                }`}
              >
                <div className="flex items-start gap-3">
                  {block.stepNumber !== undefined && (
                    <span className="font-mono-code flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#dfecfa] text-xs font-bold text-[#0a3362]">
                      {String(block.stepNumber).padStart(2, '0')}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-[15.5px] font-bold text-[#0a3362]">
                      {block.title}
                    </h4>
                    {block.description && (
                      <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
                        {block.description}
                      </p>
                    )}
                  </div>
                </div>

                {block.trimesters && block.trimesters.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {block.trimesters.map((tri) => (
                      <div
                        key={tri}
                        className="rounded-xl bg-[#dfecfa] px-2 py-2 text-center text-xs font-bold text-[#0a3362]"
                      >
                        {tri}
                      </div>
                    ))}
                  </div>
                )}

                {block.bullets && block.bullets.length > 0 && (
                  <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {block.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 rounded-xl bg-[#f4f8fe] px-3 py-2 text-[13px] font-medium text-[#0b2a4d]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b5cab]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {block.serviceGroups && block.serviceGroups.length > 0 && (
                  <div className="mt-3 space-y-4">
                    {block.serviceGroups.map((group, gIdx) => (
                      <div key={`${group.title ?? 'sg'}-${gIdx}`}>
                        {group.title && (
                          <h5 className="mb-1.5 text-[11.5px] font-bold tracking-wider text-[#0b5cab] uppercase">
                            {group.title}
                          </h5>
                        )}
                        <ServiceRowList
                          items={group.items}
                          sedesMap={sedesMap}
                          activeSede={activeSede}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {block.footerNote && (
                  <p className="mt-3 text-xs text-slate-500">
                    {block.footerNote}
                  </p>
                )}

                {block.links && block.links.length > 0 && (
                  <JumpLinkGrid
                    items={block.links}
                    onNavigateToNode={onNavigateToNode}
                  />
                )}
              </div>
            )}

            {block.kind === 'decision' && (
              <InteractiveDecisionBlock
                question={block.question}
                helperNote={block.helperNote}
                outcomes={block.outcomes}
              />
            )}

            {block.kind === 'lifeCourses' && (
              <InteractiveLifeCoursesBlock
                intro={block.intro}
                stages={block.stages}
                sedesMap={sedesMap}
                activeSede={activeSede}
              />
            )}

            {block.kind === 'riskSemaphore' && (
              <InteractiveRiskSemaphoreBlock
                title={block.title}
                helperNote={block.helperNote}
                levels={block.levels}
                sedesMap={sedesMap}
                activeSede={activeSede}
                onNavigateToNode={onNavigateToNode}
              />
            )}

            {block.kind === 'accordionModules' && (
              <InteractiveAccordionModules
                title={block.title}
                modules={block.modules}
                sedesMap={sedesMap}
                activeSede={activeSede}
                onNavigateToNode={onNavigateToNode}
              />
            )}

            {block.kind === 'urgentOutcome' && (
              <div className="mt-3 rounded-2xl border-2 border-[#b0251c]/45 bg-[#fcebe9]/90 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#b0251c]" />
                  <div className="flex-1">
                    <h4 className="font-display text-[15px] font-extrabold text-[#b0251c]">
                      {block.title}
                    </h4>
                    <div className="mt-1.5 space-y-1.5 text-[13.5px] leading-relaxed text-slate-700">
                      {block.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {block.services && block.services.length > 0 && (
                      <div className="mt-3 rounded-xl bg-white/85 px-3 py-1.5">
                        <ServiceRowList
                          items={block.services}
                          sedesMap={sedesMap}
                          activeSede={activeSede}
                        />
                      </div>
                    )}
                    <p className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-[#0b2a4d]">
                      <PhoneCall className="h-3.5 w-3.5 text-[#b0251c]" />
                      <span>{block.followUp48h}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {block.kind === 'links' && (
              <div className="mt-3 rounded-2xl border border-[#0b5cab]/20 bg-[#f1f6fc]/85 p-4">
                <h4 className="text-xs font-bold tracking-wider text-[#0a3362] uppercase">
                  {block.title}
                </h4>
                <JumpLinkGrid
                  items={block.items}
                  onNavigateToNode={onNavigateToNode}
                />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

