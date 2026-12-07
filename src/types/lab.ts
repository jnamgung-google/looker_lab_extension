export type TrackId = 'explorer' | 'developer' | 'admin';
export type Locale = 'en' | 'ko' | 'th';

export interface UserCapabilities {
  canExplore: boolean;
  canDevelop: boolean;
  canAdmin: boolean;
  roleTier: 'explorer' | 'developer' | 'admin';
}

export interface LookerUser {
  id: string;
  displayName: string;
  email: string;
  personalFolderId: string;
  capabilities: UserCapabilities;
}

export interface DiscoveredExplore {
  projectName: string;
  modelName: string;
  modelLabel: string;
  name: string;
  label: string;
}

export interface DiscoveredDashboard {
  id: string;
  title: string;
  folderName?: string;
  modelNames: string[];
  projectNames: string[];
}

export interface DiscoveredBoard {
  id: string;
  title: string;
  description?: string;
}

export interface DiscoveredProject {
  id: string;
  name: string;
}

export interface DiscoveredAssets {
  explores: DiscoveredExplore[];
  dashboards: DiscoveredDashboard[];
  boards: DiscoveredBoard[];
  projects: DiscoveredProject[];
  connectionNames: string[];
}

export interface DiscoveredJoinInfo {
  name: string;
  relationship: string;
  type: string;
  sqlOn?: string;
}

export interface FieldRef {
  name: string;       // Raw LookML field name, e.g. "basic_order_items.count"
  label: string;      // Full UI label, e.g. "Basic Order Items # of Order Items"
  viewLabel: string;  // View heading in Explore picker, e.g. "Basic Order Items"
  labelShort: string; // Field text in Explore picker, e.g. "# of Order Items"
}

export interface SelectedAssets {
  modelName: string;
  exploreName: string;
  exploreLabel: string;
  baseView: string;
  primaryKeyField: string;
  baseViewDimField?: string;
  baseViewCountMeasure?: string;
  sampleJoin?: DiscoveredJoinInfo;
  dashboardId: string;
  dashboardTitle: string;
  boardId: string;
  boardTitle: string;
  projectId: string;
  projectName: string;
  sampleDimensions: string[];
  sampleMeasures: string[];
  sampleDimensionRefs?: FieldRef[];
  sampleMeasureRefs?: FieldRef[];
}

export type VerificationRuleId =
  | 'manual_only'
  | 'personal_board_or_look'
  | 'personal_folder_has_look'
  | 'personal_folder_has_dashboard'
  | 'has_connection_and_project'
  | 'dev_mode_active'
  | 'git_branch_created'
  | 'project_validated_zero_errors'
  | 'admin_has_connection'
  | 'admin_has_roles_and_users'
  | 'admin_has_user_attributes';

export interface VerificationResult {
  verified: boolean;
  message: string;
  evidence?: string;
  checkedAt: string;
}

export interface StepProgress {
  completed: boolean;
  mode: 'api' | 'manual';
  verifiedAt?: string;
  evidence?: string;
}

export type LabProgress = Record<string, StepProgress>;

export interface ConceptStage {
  stepNumber: string;
  eyebrow: string;
  title: string;
  bullets: string[];
  accent: 'slate' | 'blue' | 'indigo' | 'emerald';
}

export interface QuickReferenceRow {
  objectName: string;
  whatItIs: string;
  whenToUseIt: string;
}

export interface ActionLink {
  label: string;
  path: string;
  variant?: 'primary' | 'secondary';
}

export interface LearningResource {
  kind: 'doc' | 'video' | 'course';
  title: string;
  url: string;
  source: string;
}

export interface WalkthroughItem {
  title: string;
  body: string;
  codeSnippet?: {
    language: 'lkml' | 'sql' | 'text';
    filename?: string;
    code: string;
  };
  tip?: string;
}

export interface LabPart {
  id: string;
  trackId: TrackId;
  shortLabel: string;
  sidebarTitle: string;
  title: string;
  durationMins: number;
  points: number;
  summary: string;
  goalHeading: string;
  goalBody: string;
  conceptVisual?: {
    title: string;
    stages: ConceptStage[];
    footnote: string;
  };
  quickReference?: {
    title: string;
    headers: [string, string, string];
    rows: QuickReferenceRow[];
  };
  resources: LearningResource[];
  verificationRule: VerificationRuleId;
  verificationHint: string;
  buildActions: (assets: SelectedAssets, user: LookerUser, locale: Locale) => ActionLink[];
  buildWalkthrough: (assets: SelectedAssets, user: LookerUser, locale: Locale) => WalkthroughItem[];
}

export interface LabTrack {
  id: TrackId;
  badgeLabel: string;
  sectionLabel: string;
  durationLabel: string;
  audienceLabel: string;
  title: string;
  subtitle: string;
  description: string;
  totalPoints: number;
  accentColor: 'blue' | 'indigo' | 'emerald';
  parts: LabPart[];
}
