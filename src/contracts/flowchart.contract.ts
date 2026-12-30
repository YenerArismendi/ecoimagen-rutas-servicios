/**
 * Contratos de dominio — Flujograma Interactivo de Atención
 * Ecoimagen Salud SAS (Cúcuta).
 *
 * Regla arquitectónica: contratos primero, sin acoplamiento a React/UI.
 */

export type SedeCode = 'C' | 'A' | 'U' | 'P';

export type ExternalProviderKind = 'pet' | 'vir' | 'tel' | 'eme' | 'nd';

export type BranchThemeId =
  | 'root'
  | 'access'
  | 'consult'
  | 'priority'
  | 'routes'
  | 'cancer'
  | 'studies';

export type NodeIconId =
  | 'user'
  | 'activity'
  | 'heart-pulse'
  | 'baby'
  | 'shield-check'
  | 'stethoscope'
  | 'scan'
  | 'flask'
  | 'waveform'
  | 'compass'
  | 'route'
  | 'clipboard-list'
  | 'sparkles'
  | 'users'
  | 'brain'
  | 'lungs'
  | 'droplets'
  | 'ribbon'
  | 'building'
  | 'siren'
  | 'microscope';

export type NodeLevel = 0 | 1 | 2 | 3 | 4;

export type ExpansionBehavior = 'focus' | 'open';
export type FlowOrientation = 'radial' | 'horizontal' | 'vertical';

export interface SedeInfo {
  readonly code: SedeCode;
  readonly name: string;
  readonly shortName: string;
  readonly location: string;
  readonly color: string;
  readonly softBg: string;
  readonly note?: string;
  readonly services: readonly string[];
}

export interface ServiceRowItem {
  readonly name: string;
  readonly sedes: readonly SedeCode[];
  readonly externalKind?: ExternalProviderKind;
  readonly note?: string;
  readonly cups: string;
}

export interface ServiceSubgroup {
  readonly title?: string;
  readonly items: readonly ServiceRowItem[];
}

export interface RouteJumpLink {
  readonly targetNodeId: string;
  readonly label: string;
  readonly subtitle?: string;
}

export interface DecisionOutcome {
  readonly id: string;
  readonly label: string;
  readonly tone: 'ok' | 'urgent' | 'warning';
  readonly title: string;
  readonly description: string;
  readonly extraNote?: string;
}

export interface LifeCourseStage {
  readonly id: string;
  readonly name: string;
  readonly ageRange: string;
  readonly fullRange?: string;
  readonly groups: readonly ServiceSubgroup[];
}

export interface RiskSemaphoreLevel {
  readonly id: string;
  readonly tone: 'high' | 'moderate' | 'low';
  readonly title: string;
  readonly subtitle: string;
  readonly criteriaIntro?: string;
  readonly criteria: readonly string[];
  readonly followUpText: string;
  readonly goalBadge?: string;
  readonly controls: readonly ServiceRowItem[];
  readonly followUpExams?: readonly ServiceRowItem[];
  readonly followUpExtraNote?: string;
  readonly extendedStudiesTitle?: string;
  readonly extendedStudies?: readonly ServiceRowItem[];
  readonly specialists?: readonly ServiceRowItem[];
  readonly links?: readonly RouteJumpLink[];
}

export interface ExpandableSubModule {
  readonly id: string;
  readonly badge?: string;
  readonly title: string;
  readonly subtitle: string;
  readonly blocks: readonly FlowDetailBlock[];
}

export type FlowDetailBlock =
  | {
    readonly kind: 'emergency';
    readonly title: string;
    readonly description: string;
  }
  | {
    readonly kind: 'notice';
    readonly text: string;
    readonly tone?: 'muted' | 'urgent' | 'brand';
  }
  | {
    readonly kind: 'milestone';
    readonly title: string;
    readonly subtitle?: string;
  }
  | {
    readonly kind: 'step';
    readonly stepNumber?: number;
    readonly title: string;
    readonly description?: string;
    readonly variant?: 'default' | 'preconception' | 'extra';
    readonly bullets?: readonly string[];
    readonly trimesters?: readonly string[];
    readonly serviceGroups?: readonly ServiceSubgroup[];
    readonly footerNote?: string;
    readonly links?: readonly RouteJumpLink[];
  }
  | {
    readonly kind: 'decision';
    readonly question: string;
    readonly helperNote?: string;
    readonly outcomes: readonly DecisionOutcome[];
  }
  | {
    readonly kind: 'lifeCourses';
    readonly intro: string;
    readonly stages: readonly LifeCourseStage[];
  }
  | {
    readonly kind: 'riskSemaphore';
    readonly title: string;
    readonly helperNote?: string;
    readonly levels: readonly RiskSemaphoreLevel[];
  }
  | {
    readonly kind: 'accordionModules';
    readonly title?: string;
    readonly modules: readonly ExpandableSubModule[];
  }
  | {
    readonly kind: 'urgentOutcome';
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly services?: readonly ServiceRowItem[];
    readonly followUp48h: string;
  }
  | {
    readonly kind: 'links';
    readonly title: string;
    readonly items: readonly RouteJumpLink[];
  };

export interface FlowNodeContract {
  readonly id: string;
  readonly parentId: string | null;
  readonly level: NodeLevel;
  readonly theme: BranchThemeId;
  readonly icon: NodeIconId;
  readonly code: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly leadsToHint?: string;
  readonly availableSedes: readonly SedeCode[];
  readonly detailBlocks: readonly FlowDetailBlock[];
  readonly opensStageOnClick?: boolean;
  readonly externalPortfolioUrl?: string;
}

export interface BranchThemePalette {
  readonly id: BranchThemeId;
  readonly label: string;
  readonly accent: string;
  readonly accentSoft: string;
  readonly border: string;
  readonly badgeBg: string;
  readonly badgeText: string;
  readonly glow: string;
  readonly edgeActive: string;
  readonly edgeIdle: string;
  readonly gradientFrom: string;
  readonly gradientTo: string;
}

export interface PositionedFlowNode {
  readonly node: FlowNodeContract;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly originX: number;
  readonly originY: number;
  readonly childCount: number;
  readonly isExpanded: boolean;
  readonly isSelected: boolean;
  readonly isOnActivePath: boolean;
  readonly depthIndex: number;
  readonly siblingIndex: number;
}

export interface PositionedFlowEdge {
  readonly id: string;
  readonly sourceId: string;
  readonly targetId: string;
  readonly theme: BranchThemeId;
  readonly sourceX: number;
  readonly sourceY: number;
  readonly targetX: number;
  readonly targetY: number;
  readonly isActive: boolean;
}

export interface FlowLayoutSnapshot {
  readonly nodes: readonly PositionedFlowNode[];
  readonly edges: readonly PositionedFlowEdge[];
  readonly bounds: {
    readonly minX: number;
    readonly maxX: number;
    readonly minY: number;
    readonly maxY: number;
    readonly width: number;
    readonly height: number;
  };
}

export interface CanvasViewportState {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
}

export interface CupsEntry {
  readonly code: string;
  readonly description: string;
}

export interface FlowCatalogContract {
  readonly organizationName: string;
  readonly organizationSubtitle: string;
  readonly organizationTagline: string;
  readonly emergencyBannerTitle: string;
  readonly emergencyBannerDetail: string;
  readonly rootId: string;
  readonly sedes: readonly SedeInfo[];
  readonly nodes: readonly FlowNodeContract[];
}
