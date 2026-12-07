import type { Looker40SDK } from '@looker/sdk';
import type { ExtensionSDK } from '@looker/extension-sdk';
import type {
  DiscoveredAssets,
  DiscoveredBoard,
  DiscoveredDashboard,
  DiscoveredExplore,
  DiscoveredJoinInfo,
  DiscoveredProject,
  FieldRef,
  LabProgress,
  Locale,
  LookerUser,
  SelectedAssets,
  VerificationResult,
  VerificationRuleId,
} from '../types/lab';

const PROGRESS_STORAGE_KEY = 'looker_lab_companion_progress_v1';
const ASSETS_STORAGE_KEY = 'looker_lab_companion_selected_assets_v1';
const LOCALE_STORAGE_KEY = 'looker_lab_companion_locale_v1';

export interface PreviewSimulationState {
  hasSavedLook: boolean;
  hasSavedDashboard: boolean;
  hasPersonalBoard: boolean;
  hasConnectionAndProject: boolean;
  inDevMode: boolean;
  hasDevBranch: boolean;
  lookmlValidatedClean: boolean;
}

export const DEFAULT_PREVIEW_SIM: PreviewSimulationState = {
  hasSavedLook: false,
  hasSavedDashboard: false,
  hasPersonalBoard: false,
  hasConnectionAndProject: true,
  inDevMode: false,
  hasDevBranch: false,
  lookmlValidatedClean: false,
};

export const PREVIEW_USER: LookerUser = {
  id: '42',
  displayName: 'Alex Morgan (Preview)',
  email: 'alex.morgan@company.com',
  personalFolderId: '18401',
  capabilities: {
    canExplore: true,
    canDevelop: true,
    canAdmin: true,
    roleTier: 'admin',
  },
};

export const PREVIEW_ASSETS: DiscoveredAssets = {
  explores: [
    {
      projectName: 'retail_analytics_lkml',
      modelName: 'retail_analytics',
      modelLabel: 'Retail Analytics',
      name: 'order_items',
      label: 'Orders & Revenue',
    },
    {
      projectName: 'retail_analytics_lkml',
      modelName: 'retail_analytics',
      modelLabel: 'Retail Analytics',
      name: 'inventory_items',
      label: 'Inventory & Merchandising',
    },
    {
      projectName: 'customer_360_lkml',
      modelName: 'customer_360',
      modelLabel: 'Customer 360',
      name: 'user_events',
      label: 'Digital Funnel & Events',
    },
  ],
  dashboards: [
    {
      id: '2368',
      title: 'Operations & Merchandising Pulse',
      folderName: 'Shared / Executive',
      modelNames: ['retail_analytics'],
      projectNames: ['retail_analytics_lkml'],
    },
    {
      id: '2410',
      title: 'Regional Sales Performance',
      folderName: 'Shared / Commercial',
      modelNames: ['retail_analytics'],
      projectNames: ['retail_analytics_lkml'],
    },
    {
      id: '2505',
      title: 'Customer Retention & Cohorts',
      folderName: 'Shared / Growth',
      modelNames: ['customer_360'],
      projectNames: ['customer_360_lkml'],
    },
  ],
  boards: [
    { id: '694', title: 'Operations & Commercial Hub', description: 'Curated executive dashboards and saved looks' },
    { id: '712', title: 'Analytics Onboarding Portal', description: 'Starter content for new Looker users' },
  ],
  projects: [
    { id: 'retail_analytics_lkml', name: 'retail_analytics_lkml' },
    { id: 'customer_360_lkml', name: 'customer_360_lkml' },
  ],
  connectionNames: ['bigquery_analytics_prod'],
};

const PREVIEW_FIELDS_BY_EXPLORE: Record<
  string,
  {
    baseView: string;
    primaryKeyField: string;
    sampleJoin: DiscoveredJoinInfo;
    dimensions: string[];
    measures: string[];
  }
> = {
  'retail_analytics::order_items': {
    baseView: 'order_items',
    primaryKeyField: 'id',
    sampleJoin: {
      name: 'products',
      relationship: 'many_to_one',
      type: 'left_outer',
      sqlOn: '${order_items.product_id} = ${products.id}',
    },
    dimensions: ['order_items.created_month', 'products.category', 'users.country', 'order_items.status'],
    measures: ['order_items.total_sale_price', 'order_items.order_count', 'order_items.gross_margin_pct'],
  },
  'retail_analytics::inventory_items': {
    baseView: 'inventory_items',
    primaryKeyField: 'id',
    sampleJoin: {
      name: 'distribution_centers',
      relationship: 'many_to_one',
      type: 'left_outer',
      sqlOn: '${inventory_items.product_distribution_center_id} = ${distribution_centers.id}',
    },
    dimensions: ['inventory_items.created_month', 'products.department', 'distribution_centers.name'],
    measures: ['inventory_items.count', 'inventory_items.total_cost', 'inventory_items.average_cost'],
  },
  'customer_360::user_events': {
    baseView: 'user_events',
    primaryKeyField: 'event_id',
    sampleJoin: {
      name: 'users',
      relationship: 'many_to_one',
      type: 'left_outer',
      sqlOn: '${user_events.user_id} = ${users.id}',
    },
    dimensions: ['user_events.event_date', 'user_events.traffic_source', 'user_events.event_type'],
    measures: ['user_events.session_count', 'user_events.unique_users', 'user_events.conversion_rate'],
  },
};

export function isRunningInsideLooker(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function buildDefaultSelectedAssets(assets: DiscoveredAssets): SelectedAssets {
  // Prefer a project that actually has Explores so the user lands on real data
  const projectsWithExplores = new Set(assets.explores.map((e) => e.projectName).filter(Boolean));
  const firstProject =
    assets.projects.find((p) => projectsWithExplores.has(p.id)) ?? assets.projects[0];
  const projectId = firstProject?.id ?? assets.explores[0]?.projectName ?? '';

  const projectExplores = projectId
    ? assets.explores.filter((e) => e.projectName === projectId)
    : assets.explores;
  const firstExplore = projectExplores[0] ?? assets.explores[0];

  const projectDashboards = projectId
    ? assets.dashboards.filter((d) => d.projectNames.includes(projectId))
    : assets.dashboards;
  const firstDash = projectDashboards[0];
  const firstBoard = assets.boards[0];

  const key = firstExplore ? `${firstExplore.modelName}::${firstExplore.name}` : '';
  const presetFields = PREVIEW_FIELDS_BY_EXPLORE[key];

  return {
    modelName: firstExplore?.modelName ?? 'your_model',
    exploreName: firstExplore?.name ?? 'your_explore',
    exploreLabel: firstExplore?.label ?? 'Your Primary Explore',
    baseView: presetFields?.baseView ?? firstExplore?.name ?? 'orders',
    primaryKeyField: presetFields?.primaryKeyField ?? 'id',
    sampleJoin: presetFields?.sampleJoin,
    dashboardId: firstDash?.id ?? '',
    dashboardTitle: firstDash?.title ?? '',
    boardId: firstBoard?.id ?? '',
    boardTitle: firstBoard?.title ?? 'Select a Board',
    projectId,
    projectName: firstProject?.name ?? projectId ?? 'Select a LookML Project',
    sampleDimensions: presetFields?.dimensions ?? ['created_month', 'category', 'region'],
    sampleMeasures: presetFields?.measures ?? ['total_revenue', 'count'],
  };
}

export async function fetchLiveUser(sdk: Looker40SDK): Promise<LookerUser> {
  const [meRes, sessionRes, rolesRes] = await Promise.allSettled([
    sdk.ok(sdk.me('id,display_name,email,personal_folder_id,can')),
    sdk.ok(sdk.session()),
    sdk.ok(sdk.all_roles({ fields: 'id' })),
  ]);

  const me = meRes.status === 'fulfilled' ? meRes.value : null;
  const session = sessionRes.status === 'fulfilled' ? sessionRes.value : null;

  const meCan = (me?.can ?? {}) as Record<string, boolean | undefined>;
  const sessionCan = (session?.can ?? {}) as Record<string, boolean | undefined>;

  // Admin check: user has manage-user/admin capabilities or can list instance roles
  const canAdmin = Boolean(
    meCan.create ||
      meCan.destroy ||
      meCan.use_admin_agent ||
      (rolesRes.status === 'fulfilled' && Array.isArray(rolesRes.value) && rolesRes.value.length > 0)
  );

  // Developer check: user can enter Development Mode (session.can.update) or is Admin
  const canDevelop = Boolean(canAdmin || sessionCan.update);

  const roleTier: 'explorer' | 'developer' | 'admin' = canAdmin
    ? 'admin'
    : canDevelop
    ? 'developer'
    : 'explorer';

  return {
    id: String(me?.id ?? ''),
    displayName: me?.display_name || me?.email || 'Looker User',
    email: me?.email || '',
    personalFolderId: String(me?.personal_folder_id ?? ''),
    capabilities: {
      canExplore: true,
      canDevelop,
      canAdmin,
      roleTier,
    },
  };
}

export async function discoverLiveAssets(sdk: Looker40SDK): Promise<DiscoveredAssets> {
  const [modelsRes, dashboardsRes, boardsRes, projectsRes, connectionsRes] = await Promise.allSettled([
    sdk.ok(sdk.all_lookml_models({ fields: 'name,label,project_name,explores' })),
    sdk.ok(
      sdk.search_dashboards({
        fields: 'id,title,folder(name),model(id),dashboard_elements(query(model),result_maker(query(model)))',
        limit: 120,
      })
    ),
    sdk.ok(sdk.all_boards('id,title,description')),
    sdk.ok(sdk.all_projects('id,name')),
    sdk.ok(sdk.all_connections('name')),
  ]);

  const modelToProject = new Map<string, string>();
  const explores: DiscoveredExplore[] = [];
  if (modelsRes.status === 'fulfilled' && Array.isArray(modelsRes.value)) {
    for (const model of modelsRes.value) {
      if (!model.name) continue;
      const projName = model.project_name || '';
      if (projName) modelToProject.set(model.name, projName);
      if (!Array.isArray(model.explores)) continue;
      for (const exp of model.explores) {
        if (!exp.name || exp.hidden) continue;
        explores.push({
          projectName: projName,
          modelName: model.name,
          modelLabel: model.label || model.name,
          name: exp.name,
          label: exp.label || exp.name,
        });
      }
    }
  }

  const dashboards: DiscoveredDashboard[] = [];
  if (dashboardsRes.status === 'fulfilled' && Array.isArray(dashboardsRes.value)) {
    for (const d of dashboardsRes.value) {
      if (!d.id || !d.title) continue;
      const modelSet = new Set<string>();
      if (d.model?.id) modelSet.add(d.model.id);
      if (Array.isArray(d.dashboard_elements)) {
        for (const el of d.dashboard_elements) {
          const m1 = el?.query?.model;
          const m2 = el?.result_maker?.query?.model;
          if (m1) modelSet.add(m1);
          if (m2) modelSet.add(m2);
        }
      }
      const modelNames = Array.from(modelSet);
      const projectSet = new Set<string>();
      for (const m of modelNames) {
        const p = modelToProject.get(m);
        if (p) projectSet.add(p);
      }
      dashboards.push({
        id: String(d.id),
        title: d.title,
        folderName: d.folder?.name || undefined,
        modelNames,
        projectNames: Array.from(projectSet),
      });
    }
  }

  const boards: DiscoveredBoard[] = [];
  if (boardsRes.status === 'fulfilled' && Array.isArray(boardsRes.value)) {
    for (const b of boardsRes.value.slice(0, 40)) {
      if (!b.id || !b.title) continue;
      boards.push({
        id: String(b.id),
        title: b.title,
        description: b.description || undefined,
      });
    }
  }

  const projects: DiscoveredProject[] = [];
  if (projectsRes.status === 'fulfilled' && Array.isArray(projectsRes.value)) {
    for (const p of projectsRes.value) {
      if (!p.id) continue;
      projects.push({
        id: p.id,
        name: p.name || p.id,
      });
    }
  }

  // Fallback for Explorer-only users who do not have `develop` permission to call `all_projects`:
  // derive project entries from the `project_name` metadata already present on `all_lookml_models`
  if (projects.length === 0 && explores.length > 0) {
    const seen = new Set<string>();
    for (const exp of explores) {
      if (exp.projectName && !seen.has(exp.projectName)) {
        seen.add(exp.projectName);
        projects.push({ id: exp.projectName, name: exp.projectName });
      }
    }
  }

  // Sort projects so those with Explores appear first
  const projectsWithExplores = new Set(explores.map((e) => e.projectName).filter(Boolean));
  projects.sort((a, b) => {
    const aHas = projectsWithExplores.has(a.id) ? 0 : 1;
    const bHas = projectsWithExplores.has(b.id) ? 0 : 1;
    if (aHas !== bHas) return aHas - bHas;
    return a.name.localeCompare(b.name);
  });

  const connectionNames: string[] = [];
  if (connectionsRes.status === 'fulfilled' && Array.isArray(connectionsRes.value)) {
    for (const c of connectionsRes.value) {
      if (c.name) connectionNames.push(c.name);
    }
  }

  return { explores, dashboards, boards, projects, connectionNames };
}

export async function fetchExploreFields(
  sdk: Looker40SDK | null,
  modelName: string,
  exploreName: string
): Promise<{
  baseView: string;
  primaryKeyField: string;
  baseViewDimField: string;
  baseViewCountMeasure: string;
  sampleJoin?: DiscoveredJoinInfo;
  dimensions: string[];
  measures: string[];
  dimensionRefs: FieldRef[];
  measureRefs: FieldRef[];
}> {
  const toFallbackRef = (raw: string): FieldRef => {
    const [v = exploreName, f = raw] = raw.includes('.') ? raw.split('.') : [exploreName, raw];
    const fmt = (s: string) => s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return { name: raw, viewLabel: fmt(v), labelShort: fmt(f), label: `${fmt(v)} ${fmt(f)}` };
  };

  const key = `${modelName}::${exploreName}`;
  if (!sdk) {
    const preset = PREVIEW_FIELDS_BY_EXPLORE[key] ?? {
      baseView: exploreName,
      primaryKeyField: 'id',
      sampleJoin: {
        name: 'related_view',
        relationship: 'many_to_one',
        type: 'left_outer',
        sqlOn: `\${${exploreName}.related_id} = \${related_view.id}`,
      },
      dimensions: [`${exploreName}.created_date`, `${exploreName}.category`, `${exploreName}.region`],
      measures: [`${exploreName}.count`, `${exploreName}.total_amount`],
    };
    return {
      ...preset,
      baseViewDimField: 'status',
      baseViewCountMeasure: (preset.measures[0] || `${exploreName}.count`).split('.').pop() || 'count',
      dimensionRefs: preset.dimensions.map(toFallbackRef),
      measureRefs: preset.measures.map(toFallbackRef),
    };
  }

  try {
    const exp = await sdk.ok(
      sdk.lookml_model_explore({
        lookml_model_name: modelName,
        explore_name: exploreName,
        fields: 'view_name,fields,joins',
      })
    );
    const baseView = exp.view_name || exploreName;
    const allDims = (exp.fields?.dimensions ?? []).filter((d) => !d.hidden && d.name);
    const pkDim =
      allDims.find((d) => d.primary_key && d.view === baseView) ??
      (exp.fields?.dimensions ?? []).find((d) => d.primary_key);
    const primaryKeyField = pkDim?.name ? pkDim.name.split('.').pop() || 'id' : 'id';

    // Strict base-view dimension & measure for copy-pasteable LookML snippets (prevents cross-view errors)
    const baseViewDims = allDims.filter((d) => d.view === baseView && !d.primary_key);
    const baseViewStringDim =
      baseViewDims.find((d) => d.type === 'string' && !/(_id|^id$|email|zip|postal)/i.test(d.name || '')) ??
      baseViewDims[0];
    const baseViewDimField = baseViewStringDim?.name?.split('.').pop() || primaryKeyField;

    const allMeasures = (exp.fields?.measures ?? []).filter((m) => !m.hidden && m.name);
    const baseViewMeasures = allMeasures.filter((m) => m.view === baseView);
    const baseCountMeas =
      baseViewMeasures.find((m) => m.type === 'count' || m.type === 'count_distinct') ??
      baseViewMeasures[0] ??
      allMeasures[0];
    const baseViewCountMeasure = baseCountMeas?.name?.split('.').pop() || 'count';

    const toFieldRef = (f: {
      name?: string | null;
      label?: string | null;
      label_short?: string | null;
      view_label?: string | null;
      view?: string | null;
    }): FieldRef => {
      const rawName = f.name || '';
      const shortFallback = rawName.split('.').pop() || rawName;
      const viewFallback = f.view || baseView;
      const viewLabel = f.view_label || viewFallback.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const labelShort = f.label_short || shortFallback.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const label = f.label || `${viewLabel} ${labelShort}`;
      return { name: rawName, label, viewLabel, labelShort };
    };

    // Pick 1 clean time dimension (prefer month/date) + 1 distinct categorical string dimension
    const timeDim =
      allDims.find((d) => d.type === 'date_month' || d.type === 'date_date') ??
      allDims.find((d) => (d.type || '').startsWith('date'));

    const catDim =
      allDims.find(
        (d) =>
          d.type === 'string' &&
          !d.primary_key &&
          d.name !== timeDim?.name &&
          (!timeDim?.dimension_group || d.dimension_group !== timeDim.dimension_group) &&
          !/(_id|^id$|email|zip|postal)/i.test(d.name || '')
      ) ??
      allDims.find(
        (d) =>
          d.name !== timeDim?.name &&
          (!timeDim?.dimension_group || d.dimension_group !== timeDim.dimension_group)
      );

    const chosenDims: typeof allDims = [];
    if (timeDim) chosenDims.push(timeDim);
    if (catDim && !chosenDims.includes(catDim)) chosenDims.push(catDim);
    for (const d of allDims) {
      if (chosenDims.length >= 4) break;
      if (!chosenDims.includes(d)) chosenDims.push(d);
    }

    const chosenMeasures = allMeasures.slice(0, 3);

    const dimensionRefs =
      chosenDims.length > 0 ? chosenDims.map(toFieldRef) : [toFallbackRef(`${baseView}.${primaryKeyField}`)];
    const measureRefs =
      chosenMeasures.length > 0 ? chosenMeasures.map(toFieldRef) : [toFallbackRef(`${baseView}.count`)];

    const firstJoin = (exp.joins ?? []).find((j) => j.name);
    const sampleJoin: DiscoveredJoinInfo | undefined = firstJoin?.name
      ? {
          name: firstJoin.name,
          relationship: firstJoin.relationship || 'many_to_one',
          type: firstJoin.type || 'left_outer',
          sqlOn: firstJoin.sql_on || undefined,
        }
      : undefined;

    return {
      baseView,
      primaryKeyField,
      baseViewDimField,
      baseViewCountMeasure,
      sampleJoin,
      dimensions: dimensionRefs.map((d) => d.name),
      measures: measureRefs.map((m) => m.name),
      dimensionRefs,
      measureRefs,
    };
  } catch {
    const fallbackDims = [`${exploreName}.created_date`, `${exploreName}.category`];
    const fallbackMeas = [`${exploreName}.count`];
    return {
      baseView: exploreName,
      primaryKeyField: 'id',
      baseViewDimField: 'status',
      baseViewCountMeasure: 'count',
      dimensions: fallbackDims,
      measures: fallbackMeas,
      dimensionRefs: fallbackDims.map(toFallbackRef),
      measureRefs: fallbackMeas.map(toFallbackRef),
    };
  }
}

export async function runVerificationRule(params: {
  ruleId: VerificationRuleId;
  sdk: Looker40SDK | null;
  user: LookerUser;
  assets: SelectedAssets;
  previewSim: PreviewSimulationState;
}): Promise<VerificationResult> {
  const { ruleId, sdk, user, assets, previewSim } = params;
  const now = new Date().toISOString();

  if (ruleId === 'manual_only') {
    return {
      verified: false,
      message: 'This step is self-paced. Use "Mark Step Complete" once you finish the walkthrough.',
      checkedAt: now,
    };
  }

  // Local browser preview mode simulation
  if (!sdk) {
    switch (ruleId) {
      case 'has_connection_and_project':
        return previewSim.hasConnectionAndProject
          ? {
              verified: true,
              message: 'Verified in Preview Mode: Found active database connection and LookML project.',
              evidence: `Connection: bigquery_analytics_prod · Project: ${assets.projectName}`,
              checkedAt: now,
            }
          : {
              verified: false,
              message: 'No DB connection & LookML project detected yet. Toggle "DB + Project" above to simulate.',
              checkedAt: now,
            };
      case 'personal_board_or_look':
        return previewSim.hasPersonalBoard || previewSim.hasSavedLook
          ? {
              verified: true,
              message: 'Verified in Preview Mode: Found pinned item on your Personal Board.',
              evidence: 'Board #801 · Personal Workspace',
              checkedAt: now,
            }
          : {
              verified: false,
              message: 'No new personal Board or Look detected yet. Toggle "Personal Board" in the Preview bar above.',
              checkedAt: now,
            };
      case 'personal_folder_has_look':
        return previewSim.hasSavedLook
          ? {
              verified: true,
              message: `Verified in Preview Mode: Found a saved Look in Personal Folder #${user.personalFolderId}.`,
              evidence: `Folder #${user.personalFolderId} · 1 Look`,
              checkedAt: now,
            }
          : {
              verified: false,
              message: `No Look found in Personal Folder #${user.personalFolderId} yet.`,
              checkedAt: now,
            };
      case 'personal_folder_has_dashboard':
        return previewSim.hasSavedDashboard
          ? {
              verified: true,
              message: `Verified in Preview Mode: Found a custom Dashboard in Personal Folder #${user.personalFolderId}.`,
              evidence: `Folder #${user.personalFolderId} · 1 Dashboard`,
              checkedAt: now,
            }
          : {
              verified: false,
              message: `No Dashboard found in Personal Folder #${user.personalFolderId} yet.`,
              checkedAt: now,
            };
      case 'dev_mode_active':
        return previewSim.inDevMode
          ? {
              verified: true,
              message: 'Verified in Preview Mode: Looker session is active in Development Mode.',
              evidence: 'workspace_id = "dev"',
              checkedAt: now,
            }
          : {
              verified: false,
              message: 'Session is currently in Production Mode. Switch Looker to Development Mode and sync again.',
              checkedAt: now,
            };
      case 'git_branch_created':
        return previewSim.hasDevBranch
          ? {
              verified: true,
              message: `Verified in Preview Mode: Personal Git branch detected in "${assets.projectName}".`,
              evidence: `dev-alex-morgan (${assets.projectName})`,
              checkedAt: now,
            }
          : {
              verified: false,
              message: `No personal Git branch detected in "${assets.projectName}" yet.`,
              checkedAt: now,
            };
      case 'project_validated_zero_errors':
        return previewSim.lookmlValidatedClean
          ? {
              verified: true,
              message: `Verified in Preview Mode: LookML Validator returned 0 errors for "${assets.projectName}".`,
              evidence: '0 LookML errors',
              checkedAt: now,
            }
          : {
              verified: false,
              message: `Project "${assets.projectName}" has not passed zero-error validation yet.`,
              checkedAt: now,
            };
      case 'admin_has_connection':
        return previewSim.hasConnectionAndProject
          ? {
              verified: true,
              message: 'Verified in Preview Mode: Active BigQuery database connection detected.',
              evidence: 'Connection: bigquery_analytics_prod',
              checkedAt: now,
            }
          : {
              verified: false,
              message: 'No database connection detected yet.',
              checkedAt: now,
            };
      case 'admin_has_roles_and_users':
        return {
          verified: true,
          message: 'Verified in Preview Mode: Roles & permission sets configured.',
          evidence: 'Roles: Admin, Developer, Explorer',
          checkedAt: now,
        };
      case 'admin_has_user_attributes':
        return {
          verified: true,
          message: 'Verified in Preview Mode: Custom User Attributes available for RLS/multi-tenancy.',
          evidence: 'User Attributes configured',
          checkedAt: now,
        };
    }
  }

  // Live Looker SDK verification
  try {
    switch (ruleId) {
      case 'has_connection_and_project': {
        const [conns, projs] = await Promise.all([
          sdk.ok(sdk.all_connections('name')),
          sdk.ok(sdk.all_projects('id,name')),
        ]);
        const connCount = Array.isArray(conns) ? conns.length : 0;
        const projCount = Array.isArray(projs) ? projs.length : 0;
        if (connCount > 0 && projCount > 0) {
          return {
            verified: true,
            message: `Found ${connCount} DB connection(s) and ${projCount} LookML project(s). Ready to build!`,
            evidence: `Connection: ${conns[0]?.name || 'configured'} · Project: ${projs[0]?.name || projs[0]?.id}`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: `Detected ${connCount} DB connection(s) and ${projCount} LookML project(s). Connect a database and generate a LookML project first.`,
          checkedAt: now,
        };
      }
      case 'personal_folder_has_look': {
        const looks = await sdk.ok(sdk.folder_looks(user.personalFolderId, 'id,title'));
        if (Array.isArray(looks) && looks.length > 0) {
          return {
            verified: true,
            message: `Found ${looks.length} Look(s) in Personal Folder #${user.personalFolderId}.`,
            evidence: `Latest Look: "${looks[0].title || looks[0].id}"`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: `No Looks found yet in Personal Folder #${user.personalFolderId}. Save an Explore as a Look and click Sync Status.`,
          checkedAt: now,
        };
      }
      case 'personal_folder_has_dashboard': {
        const dashes = await sdk.ok(sdk.folder_dashboards(user.personalFolderId, 'id,title'));
        if (Array.isArray(dashes) && dashes.length > 0) {
          return {
            verified: true,
            message: `Found ${dashes.length} Dashboard(s) in Personal Folder #${user.personalFolderId}.`,
            evidence: `Latest Dashboard: "${dashes[0].title || dashes[0].id}"`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: `No Dashboards found yet in Personal Folder #${user.personalFolderId}.`,
          checkedAt: now,
        };
      }
      case 'personal_board_or_look': {
        const [boards, looks] = await Promise.all([
          sdk.ok(sdk.all_boards('id,title,user_id')),
          sdk.ok(sdk.folder_looks(user.personalFolderId, 'id,title')),
        ]);
        const myBoards = (boards || []).filter((b) => String(b.user_id) === user.id);
        if (myBoards.length > 0) {
          return {
            verified: true,
            message: `Found ${myBoards.length} Board(s) created by you.`,
            evidence: `Board: "${myBoards[0].title}" (#${myBoards[0].id})`,
            checkedAt: now,
          };
        }
        if (Array.isArray(looks) && looks.length > 0) {
          return {
            verified: true,
            message: `Found saved content in Personal Folder #${user.personalFolderId}.`,
            evidence: `Look: "${looks[0].title}"`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: 'No personal Board or saved Look detected yet. Create a Board or save a filtered view, then click Sync Status.',
          checkedAt: now,
        };
      }
      case 'dev_mode_active': {
        const session = await sdk.ok(sdk.session());
        if (session.workspace_id === 'dev') {
          return {
            verified: true,
            message: 'Looker session is active in Development Mode.',
            evidence: 'workspace_id = "dev"',
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: 'You are currently in Production Mode. Toggle "Development Mode" on in the bottom-left of Looker.',
          checkedAt: now,
        };
      }
      case 'git_branch_created': {
        if (!assets.projectId) {
          return {
            verified: false,
            message: 'Select a LookML Project in the "Your Looker Data" bar above first.',
            checkedAt: now,
          };
        }
        const branches = await sdk.ok(sdk.all_git_branches(assets.projectId));
        const personal = (branches || []).find((b) => b.personal);
        if (personal) {
          return {
            verified: true,
            message: `Personal development branch detected in "${assets.projectName}".`,
            evidence: `Branch: ${personal.name}`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: `No personal Git branch found yet in "${assets.projectName}". Open the LookML IDE in Dev Mode to create one.`,
          checkedAt: now,
        };
      }
      case 'project_validated_zero_errors': {
        if (!assets.projectId) {
          return {
            verified: false,
            message: 'Select a LookML Project in the "Your Looker Data" bar above first.',
            checkedAt: now,
          };
        }
        const res = await sdk.ok(sdk.validate_project(assets.projectId));
        const errors = (res.errors || []).filter((e) => e.severity === 'error' || e.severity === 'fatal');
        if (errors.length === 0) {
          return {
            verified: true,
            message: `LookML Validator passed with 0 errors on "${assets.projectName}"!`,
            evidence: '0 LookML errors',
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: `Found ${errors.length} LookML error(s) in "${assets.projectName}". Fix them in the IDE and re-verify.`,
          evidence: errors[0]?.message ?? undefined,
          checkedAt: now,
        };
      }
      case 'admin_has_connection': {
        const conns = await sdk.ok(sdk.all_connections('name,dialect_name'));
        if (Array.isArray(conns) && conns.length > 0) {
          return {
            verified: true,
            message: `Detected ${conns.length} configured database connection(s).`,
            evidence: `${conns[0].name} (${conns[0].dialect_name || 'SQL'})`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: 'No database connections found yet. Add and test a BigQuery/SQL connection under Admin -> Connections.',
          checkedAt: now,
        };
      }
      case 'admin_has_roles_and_users': {
        const roles = await sdk.ok(sdk.all_roles({ fields: 'id,name' }));
        if (Array.isArray(roles) && roles.length > 0) {
          return {
            verified: true,
            message: `Verified ${roles.length} Role(s) configured on your Looker instance.`,
            evidence: roles
              .slice(0, 3)
              .map((r) => r.name)
              .filter(Boolean)
              .join(', '),
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: 'Could not read Roles (Admin permission required). You can use "Mark Step Complete" below.',
          checkedAt: now,
        };
      }
      case 'admin_has_user_attributes': {
        const attrs = await sdk.ok(sdk.all_user_attributes({ fields: 'id,name,is_system' }));
        const customAttrs = (attrs || []).filter((a) => !a.is_system);
        if (Array.isArray(attrs) && attrs.length > 0) {
          return {
            verified: true,
            message: `Found ${attrs.length} User Attribute(s) (${customAttrs.length} custom) ready for RLS & governance.`,
            evidence:
              customAttrs.length > 0
                ? `Custom: ${customAttrs
                    .slice(0, 3)
                    .map((a) => a.name)
                    .join(', ')}`
                : `${attrs.length} system attributes`,
            checkedAt: now,
          };
        }
        return {
          verified: false,
          message: 'No User Attributes detected yet. Create one under Admin -> User Attributes.',
          checkedAt: now,
        };
      }
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to query Looker API';
    return {
      verified: false,
      message: `API check unavailable (${msg}). You can still use "Mark Step Complete" below.`,
      checkedAt: now,
    };
  }
}

export async function loadSavedProgress(extensionSDK: ExtensionSDK | null): Promise<LabProgress> {
  if (extensionSDK) {
    try {
      const data = await extensionSDK.getContextData();
      if (data && typeof data === 'object' && 'progress' in data) {
        return (data as { progress: LabProgress }).progress || {};
      }
    } catch {
      // Fall through to localStorage
    }
  }
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LabProgress) : {};
  } catch {
    return {};
  }
}

export async function persistProgress(
  extensionSDK: ExtensionSDK | null,
  progress: LabProgress
): Promise<void> {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore
  }
  if (extensionSDK) {
    try {
      await extensionSDK.saveContextData({ progress });
    } catch {
      // Ignore
    }
  }
}

export function loadSavedAssetsSelection(): Partial<SelectedAssets> | null {
  try {
    const raw = localStorage.getItem(ASSETS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<SelectedAssets>) : null;
  } catch {
    return null;
  }
}

export function saveAssetsSelection(assets: SelectedAssets): void {
  try {
    localStorage.setItem(ASSETS_STORAGE_KEY, JSON.stringify(assets));
  } catch {
    // Ignore
  }
}

export function loadSavedLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'ko' || saved === 'th' || saved === 'en') return saved;
  } catch {
    // Ignore
  }
  return 'en';
}

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore
  }
}
