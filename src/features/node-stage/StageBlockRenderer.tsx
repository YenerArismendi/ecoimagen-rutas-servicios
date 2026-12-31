import { useState, type RefObject } from 'react';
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
  BranchThemePalette,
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
  readonly palette: BranchThemePalette;
  readonly scrollRootRef?: RefObject<HTMLDivElement | null>;
  readonly activeBlockIndex?: number;
  readonly onNavigateToNode: (nodeId: string) => void;
  readonly nested?: boolean;
}

function FlowArrowConnector({
  accent,
  isPassed,
  scrollRootRef,
}: {
  readonly accent: string;
  readonly isPassed: boolean;
  readonly scrollRootRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div aria-hidden="true" className="my-2 flex justify-center">
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ root: scrollRootRef, once: true, amount: 'some' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="h-7 w-[2.5px] origin-top rounded-full"
          style={{
            background: isPassed
              ? `linear-gradient(180deg, ${accent}55, ${accent})`
              : `linear-gradient(180deg, ${accent}25, ${accent}88)`,
          }}
        />
        <span
          className="-mt-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-xs ring-1"
          style={{
            color: accent,
            borderColor: `${accent}33`,
          }}
        >
          <ArrowDown className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

function JumpLinkGrid({
  items,
  palette,
  onNavigateToNode,
}: {
  readonly items: readonly RouteJumpLink[];
  readonly palette: BranchThemePalette;
  readonly onNavigateToNode: (nodeId: string) => void;
}) {
  const gridCols =
    items.length >= 6
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2';

  return (
    <div className={`mt-3.5 grid gap-2.5 ${gridCols}`}>
      {items.map((link) => (
        <button
          key={`${link.targetNodeId}-${link.label}`}
          type="button"
          onClick={() => onNavigateToNode(link.targetNodeId)}
          className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          style={{ borderColor: palette.border }}
        >
          <div className="min-w-0">
            <span
              className="font-display block truncate text-[13.5px] font-extrabold transition-colors"
              style={{ color: palette.accent }}
            >
              {link.label}
            </span>
            {link.subtitle && (
              <span className="mt-0.5 block truncate text-[11.5px] text-slate-500">
                {link.subtitle}
              </span>
            )}
          </div>
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
            style={{
              backgroundColor: palette.accentSoft,
              color: palette.accent,
            }}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      ))}
    </div>
  );
}

function InteractiveDecisionBlock({
  question,
  helperNote,
  outcomes,
  palette,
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
  readonly palette: BranchThemePalette;
}) {
  const [pickedId, setPickedId] = useState<string | null>(null);

  const toneStyles = {
    ok: {
      border: 'border-[#1b6b45]/35',
      activeBorder: 'border-[#1b6b45] ring-2 ring-[#1b6b45]/25',
      bg: 'bg-[#e5f4ec]/90',
      title: 'text-[#1b6b45]',
      pill: 'bg-[#1b6b45] text-white',
    },
    urgent: {
      border: 'border-[#b0251c]/35',
      activeBorder: 'border-[#b0251c] ring-2 ring-[#b0251c]/25',
      bg: 'bg-[#fcebe9]/92',
      title: 'text-[#b0251c]',
      pill: 'bg-[#b0251c] text-white',
    },
    warning: {
      border: 'border-[#955000]/35',
      activeBorder: 'border-[#955000] ring-2 ring-[#955000]/25',
      bg: 'bg-[#fbf1e2]/92',
      title: 'text-[#955000]',
      pill: 'bg-[#955000] text-white',
    },
  } as const;

  return (
    <div
      className="rounded-3xl border bg-white p-4 shadow-sm sm:p-6"
      style={{ borderColor: palette.border }}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-white shadow-md"
          style={{
            background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
          }}
        >
          <GitFork className="h-4 w-4 text-white/90" />
          <span className="font-display text-sm font-extrabold sm:text-[15.5px]">
            {question}
          </span>
        </div>
        {helperNote && (
          <p className="mt-2 text-xs text-slate-500">{helperNote}</p>
        )}
      </div>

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
                <h4
                  className={`font-display text-[15.5px] font-extrabold ${style.title}`}
                >
                  {outcome.title}
                </h4>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold transition-all ${
                    isPicked ? style.pill : 'bg-white/85 text-slate-600'
                  }`}
                >
                  {isPicked ? 'Seleccionado' : 'Destacar'}
                </span>
              </div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-700">
                {outcome.description}
              </p>
              {outcome.extraNote && (
                <p className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-slate-800">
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
  palette,
}: {
  readonly intro: string;
  readonly stages: readonly LifeCourseStage[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly palette: BranchThemePalette;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = stages[selectedIndex] ?? stages[0];

  return (
    <div
      className="rounded-3xl border bg-white p-4 shadow-sm sm:p-6"
      style={{ borderColor: palette.border }}
    >
      <p className="text-[13.5px] font-medium text-slate-600">{intro}</p>

      <div
        role="tablist"
        aria-label="Curso de vida"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6"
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
              className={`relative cursor-pointer overflow-hidden rounded-2xl border px-3 py-3 text-left transition-all ${
                isActive
                  ? 'border-transparent text-white shadow-md'
                  : 'border-slate-200/80 bg-slate-50/90 text-slate-800 hover:bg-white hover:shadow-xs'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="lifeCourseTabHighlight"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                  }}
                />
              )}
              <div className="relative z-10">
                <span className="font-display block text-[13px] leading-tight font-extrabold">
                  {stage.name}
                </span>
                <span
                  className={`mt-1 block text-[11px] font-medium ${
                    isActive ? 'text-white/90' : 'text-slate-500'
                  }`}
                >
                  {stage.ageRange}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 rounded-2xl border-2 p-4 sm:p-5"
            style={{
              backgroundColor: palette.accentSoft,
              borderColor: palette.border,
            }}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
              <h4
                className="font-display text-lg font-extrabold"
                style={{ color: palette.accent }}
              >
                {current.name}
              </h4>
              <span
                className="rounded-full px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                {current.fullRange ?? current.ageRange}
              </span>
            </div>

            <div className="space-y-4">
              {current.groups.map((group, idx) => (
                <div key={`${group.title ?? 'g'}-${idx}`}>
                  {group.title && (
                    <h5
                      className="mb-2 text-xs font-extrabold tracking-wider uppercase"
                      style={{ color: palette.accent }}
                    >
                      {group.title}
                    </h5>
                  )}
                  <ServiceRowList
                    items={group.items}
                    sedesMap={sedesMap}
                    activeSede={activeSede}
                    palette={palette}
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
  palette,
  onNavigateToNode,
}: {
  readonly title: string;
  readonly helperNote?: string;
  readonly levels: readonly RiskSemaphoreLevel[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly palette: BranchThemePalette;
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
    <div
      className="rounded-3xl border bg-white p-4 shadow-sm sm:p-6"
      style={{ borderColor: palette.border }}
    >
      <div className="text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold text-white shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
          }}
        >
          <Sparkles className="h-4 w-4 text-amber-200" />
          {title}
        </span>
        {helperNote && (
          <p className="mt-2 text-xs text-slate-500">{helperNote}</p>
        )}
      </div>

      <div className="mt-4 space-y-3">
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
                  ? `0 16px 34px -14px ${style.border}45`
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
                        className="font-display text-[15.5px] font-extrabold"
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
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                        <h5 className="text-xs font-extrabold tracking-wider text-slate-500 uppercase">
                          Quiénes clasifican aquí
                        </h5>
                        {level.criteriaIntro && (
                          <p className="mt-1 text-xs text-slate-600">
                            {level.criteriaIntro}
                          </p>
                        )}
                        <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {level.criteria.map((c) => (
                            <li
                              key={c}
                              className="flex items-start gap-2 rounded-xl bg-white px-3 py-2 text-[13px] text-slate-700 shadow-2xs"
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

                      <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                        <h5
                          className="text-xs font-extrabold tracking-wider uppercase"
                          style={{ color: palette.accent }}
                        >
                          Seguimiento y controles
                        </h5>
                        <p className="mt-1.5 text-[13.5px] font-medium text-slate-700">
                          {level.followUpText}
                        </p>
                        <div className="mt-3">
                          <ServiceRowList
                            items={level.controls}
                            sedesMap={sedesMap}
                            activeSede={activeSede}
                            palette={palette}
                          />
                        </div>

                        {level.followUpExams && level.followUpExams.length > 0 && (
                          <div className="mt-4 border-t border-slate-200/70 pt-3.5">
                            <h6 className="mb-2 text-[11.5px] font-extrabold tracking-wider text-slate-500 uppercase">
                              Exámenes de seguimiento
                            </h6>
                            <ServiceRowList
                              items={level.followUpExams}
                              sedesMap={sedesMap}
                              activeSede={activeSede}
                              palette={palette}
                            />
                            {level.followUpExtraNote && (
                              <p className="mt-2.5 text-xs text-slate-500">
                                {level.followUpExtraNote}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {(level.extendedStudies || level.specialists || level.links) && (
                        <div
                          className="rounded-2xl border p-4"
                          style={{
                            backgroundColor: palette.accentSoft,
                            borderColor: palette.border,
                          }}
                        >
                          <h5
                            className="text-xs font-extrabold tracking-wider uppercase"
                            style={{ color: palette.accent }}
                          >
                            {level.extendedStudiesTitle ?? 'Si se requiere'}
                          </h5>
                          {level.extendedStudies && (
                            <div className="mt-2.5">
                              <ServiceRowList
                                items={level.extendedStudies}
                                sedesMap={sedesMap}
                                activeSede={activeSede}
                                palette={palette}
                              />
                            </div>
                          )}
                          {level.specialists && (
                            <div className="mt-3.5">
                              <h6 className="mb-2 text-[11.5px] font-extrabold tracking-wider text-slate-500 uppercase">
                                Valoración por especialista
                              </h6>
                              <ServiceRowList
                                items={level.specialists}
                                sedesMap={sedesMap}
                                activeSede={activeSede}
                                palette={palette}
                              />
                            </div>
                          )}
                          {level.links && level.links.length > 0 && (
                            <JumpLinkGrid
                              items={level.links}
                              palette={palette}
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
  palette,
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
  readonly palette: BranchThemePalette;
  readonly onNavigateToNode: (nodeId: string) => void;
}) {
  const [openId, setOpenId] = useState<string>(modules[0]?.id ?? '');

  return (
    <div className="space-y-3">
      {title && (
        <h4
          className="font-display text-sm font-extrabold"
          style={{ color: palette.accent }}
        >
          {title}
        </h4>
      )}

      <div className="space-y-2.5">
        {modules.map((mod) => {
          const isOpen = openId === mod.id;
          return (
            <div
              key={mod.id}
              className="overflow-hidden rounded-2xl border-2 bg-white transition-all duration-200"
              style={{
                borderColor: isOpen ? palette.accent : 'rgba(15, 23, 42, 0.08)',
                boxShadow: isOpen
                  ? `0 14px 30px -16px ${palette.glow}`
                  : undefined,
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : mod.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors"
                style={{
                  backgroundColor: isOpen ? palette.accentSoft : '#ffffff',
                }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-extrabold text-slate-900">
                      {mod.title}
                    </span>
                    {mod.badge && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        {mod.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {mod.subtitle}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  style={{ color: palette.accent }}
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
                        palette={palette}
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
  palette,
  scrollRootRef,
  activeBlockIndex = 0,
  onNavigateToNode,
  nested = false,
}: StageBlockRendererProps) {
  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        const showConnector =
          index > 0 &&
          block.kind !== 'notice' &&
          blocks[index - 1]?.kind !== 'notice' &&
          block.kind !== 'links' &&
          block.kind !== 'urgentOutcome';

        const isActiveBlock = !nested && activeBlockIndex === index;
        const isPassedBlock = !nested && index <= activeBlockIndex;
        const useScrollReveal = !nested && index > 0;

        return (
          <motion.div
            key={`${block.kind}-${index}`}
            id={nested ? undefined : `stage-block-${index}`}
            data-stage-block-index={nested ? undefined : index}
            initial={
              nested
                ? false
                : useScrollReveal
                  ? { opacity: 0, y: 34, scale: 0.975 }
                  : { opacity: 0, y: 14 }
            }
            animate={useScrollReveal ? undefined : { opacity: 1, y: 0 }}
            whileInView={
              useScrollReveal ? { opacity: 1, y: 0, scale: 1 } : undefined
            }
            viewport={
              useScrollReveal
                ? {
                    root: scrollRootRef,
                    once: true,
                    amount: 'some',
                    margin: '0px 0px -16px 0px',
                  }
                : undefined
            }
            transition={{
              type: 'spring',
              stiffness: 230,
              damping: 26,
              mass: 0.85,
            }}
            className="scroll-mt-5"
          >
            {showConnector && (
              <FlowArrowConnector
                accent={palette.accent}
                isPassed={isPassedBlock}
                scrollRootRef={scrollRootRef}
              />
            )}

            {block.kind === 'emergency' && (
              <div className="relative overflow-hidden rounded-3xl border border-[#b0251c]/30 bg-gradient-to-r from-[#b0251c] to-[#dc2626] p-4 text-white shadow-md sm:p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/18 backdrop-blur-xs">
                    <Siren className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-display text-[15.5px] font-extrabold">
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
                className={`py-1 text-center text-xs font-bold ${
                  block.tone === 'urgent' ? 'text-[#b0251c]' : ''
                }`}
                style={
                  block.tone === 'urgent'
                    ? undefined
                    : { color: palette.accent }
                }
              >
                {block.text}
              </p>
            )}

            {block.kind === 'milestone' && (
              <div className="my-3 flex items-center gap-3">
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: palette.border }}
                />
                <div className="flex flex-col items-center text-center">
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-white shadow-md"
                    style={{
                      background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                    }}
                  >
                    <Flag className="h-4 w-4 text-white/90" />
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
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: palette.border }}
                />
              </div>
            )}

            {block.kind === 'step' && (
              <div
                className={`relative overflow-hidden rounded-3xl border bg-white p-4 transition-all duration-300 sm:p-5 ${
                  block.variant === 'preconception' ? 'border-dashed' : ''
                }`}
                style={{
                  borderColor: isActiveBlock
                    ? palette.accent
                    : block.variant === 'preconception'
                      ? palette.accent
                      : palette.border,
                  backgroundColor:
                    block.variant === 'extra' ? palette.accentSoft : '#ffffff',
                  boxShadow: isActiveBlock
                    ? `0 18px 36px -18px ${palette.glow}, 0 2px 10px -2px rgba(15, 23, 42, 0.05)`
                    : '0 4px 16px -8px rgba(15, 23, 42, 0.06)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-1.5 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(180deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                    opacity: isActiveBlock ? 1 : 0.72,
                  }}
                />

                <div className="pl-2">
                  <div className="flex items-start gap-3">
                    {block.stepNumber !== undefined && (
                      <span
                        className="font-mono-code flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-xs"
                        style={{
                          background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                        }}
                      >
                        {String(block.stepNumber).padStart(2, '0')}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-[16px] font-extrabold text-slate-900">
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
                    <div className="mt-3.5 grid grid-cols-3 gap-2">
                      {block.trimesters.map((tri) => (
                        <div
                          key={tri}
                          className="rounded-2xl px-3 py-2.5 text-center text-xs font-extrabold"
                          style={{
                            backgroundColor: palette.badgeBg,
                            color: palette.badgeText,
                          }}
                        >
                          {tri}
                        </div>
                      ))}
                    </div>
                  )}

                  {block.bullets && block.bullets.length > 0 && (
                    <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {block.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-[13px] font-semibold text-slate-800"
                          style={{
                            backgroundColor: palette.accentSoft,
                            borderColor: palette.border,
                          }}
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: palette.accent }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {block.serviceGroups && block.serviceGroups.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {block.serviceGroups.map((group, gIdx) => (
                        <div key={`${group.title ?? 'sg'}-${gIdx}`}>
                          {group.title && (
                            <h5
                              className="mb-2 text-[11.5px] font-extrabold tracking-wider uppercase"
                              style={{ color: palette.accent }}
                            >
                              {group.title}
                            </h5>
                          )}
                          <ServiceRowList
                            items={group.items}
                            sedesMap={sedesMap}
                            activeSede={activeSede}
                            palette={palette}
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
                      palette={palette}
                      onNavigateToNode={onNavigateToNode}
                    />
                  )}
                </div>
              </div>
            )}

            {block.kind === 'decision' && (
              <InteractiveDecisionBlock
                question={block.question}
                helperNote={block.helperNote}
                outcomes={block.outcomes}
                palette={palette}
              />
            )}

            {block.kind === 'lifeCourses' && (
              <InteractiveLifeCoursesBlock
                intro={block.intro}
                stages={block.stages}
                sedesMap={sedesMap}
                activeSede={activeSede}
                palette={palette}
              />
            )}

            {block.kind === 'riskSemaphore' && (
              <InteractiveRiskSemaphoreBlock
                title={block.title}
                helperNote={block.helperNote}
                levels={block.levels}
                sedesMap={sedesMap}
                activeSede={activeSede}
                palette={palette}
                onNavigateToNode={onNavigateToNode}
              />
            )}

            {block.kind === 'accordionModules' && (
              <InteractiveAccordionModules
                title={block.title}
                modules={block.modules}
                sedesMap={sedesMap}
                activeSede={activeSede}
                palette={palette}
                onNavigateToNode={onNavigateToNode}
              />
            )}

            {block.kind === 'urgentOutcome' && (
              <div className="mt-3 rounded-3xl border-2 border-[#b0251c]/45 bg-[#fcebe9]/95 p-4 shadow-xs sm:p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#b0251c]" />
                  <div className="flex-1">
                    <h4 className="font-display text-[15.5px] font-extrabold text-[#b0251c]">
                      {block.title}
                    </h4>
                    <div className="mt-1.5 space-y-1.5 text-[13.5px] leading-relaxed text-slate-700">
                      {block.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {block.services && block.services.length > 0 && (
                      <div className="mt-3">
                        <ServiceRowList
                          items={block.services}
                          sedesMap={sedesMap}
                          activeSede={activeSede}
                          palette={palette}
                        />
                      </div>
                    )}
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                      <PhoneCall className="h-3.5 w-3.5 text-[#b0251c]" />
                      <span>{block.followUp48h}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {block.kind === 'links' && (
              <div
                className="mt-3 rounded-3xl border p-4 sm:p-5"
                style={{
                  backgroundColor: palette.accentSoft,
                  borderColor: palette.border,
                }}
              >
                <h4
                  className="text-xs font-extrabold tracking-wider uppercase"
                  style={{ color: palette.accent }}
                >
                  {block.title}
                </h4>
                <JumpLinkGrid
                  items={block.items}
                  palette={palette}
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
