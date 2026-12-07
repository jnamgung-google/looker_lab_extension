import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ExtensionContext } from '@looker/extension-sdk-react';
import type { Looker40SDK } from '@looker/sdk';
import type { ExtensionSDK } from '@looker/extension-sdk';
import { FlaskConical } from 'lucide-react';
import { getLabTracks, getTrackById } from './data/curriculum';
import { UI_STRINGS } from './i18n/uiStrings';
import { Sidebar, type ActiveView } from './components/Sidebar';
import { DataSelectorBar } from './components/DataSelectorBar';
import { StepView } from './components/StepView';
import { LabOverview } from './components/LabOverview';
import { HowItWorks } from './components/HowItWorks';
import { EmbedWorkspacePane, type EmbedTarget } from './components/EmbedWorkspacePane';
import {
  DEFAULT_PREVIEW_SIM,
  PREVIEW_ASSETS,
  PREVIEW_USER,
  buildDefaultSelectedAssets,
  discoverLiveAssets,
  fetchExploreFields,
  fetchLiveUser,
  loadSavedAssetsSelection,
  loadSavedLocale,
  loadSavedProgress,
  persistProgress,
  runVerificationRule,
  saveAssetsSelection,
  saveLocale,
  type PreviewSimulationState,
} from './services/lookerService';
import type {
  DiscoveredAssets,
  LabProgress,
  Locale,
  LookerUser,
  SelectedAssets,
  TrackId,
  VerificationResult,
} from './types/lab';

interface LabAppInnerProps {
  sdk: Looker40SDK | null;
  extensionSDK: ExtensionSDK | null;
  isPreviewMode: boolean;
}

export const LabAppInner: React.FC<LabAppInnerProps> = ({ sdk, extensionSDK, isPreviewMode }) => {
  const [locale, setLocale] = useState<Locale>(() => loadSavedLocale());
  const ui = UI_STRINGS[locale];
  const allTracks = useMemo(() => getLabTracks(locale), [locale]);

  const [user, setUser] = useState<LookerUser>(PREVIEW_USER);
  const [previewRole, setPreviewRole] = useState<'explorer' | 'developer' | 'admin'>('admin');

  const effectiveUser: LookerUser = useMemo(() => {
    if (!isPreviewMode) return user;
    return {
      ...user,
      capabilities: {
        canExplore: true,
        canDevelop: previewRole === 'developer' || previewRole === 'admin',
        canAdmin: previewRole === 'admin',
        roleTier: previewRole,
      },
    };
  }, [isPreviewMode, user, previewRole]);

  // Filter tracks strictly by the user's Looker permissions
  const tracks = useMemo(() => {
    return allTracks.filter((t) => {
      if (t.id === 'explorer') return effectiveUser.capabilities.canExplore;
      if (t.id === 'developer') return effectiveUser.capabilities.canDevelop;
      if (t.id === 'admin') return effectiveUser.capabilities.canAdmin;
      return true;
    });
  }, [allTracks, effectiveUser.capabilities]);
  const [discovered, setDiscovered] = useState<DiscoveredAssets>(PREVIEW_ASSETS);
  const [selectedAssets, setSelectedAssets] = useState<SelectedAssets>(() =>
    buildDefaultSelectedAssets(PREVIEW_ASSETS)
  );
  const [isLoadingAssets, setIsLoadingAssets] = useState(false);

  const [activeTrackId, setActiveTrackId] = useState<TrackId>('explorer');
  const [activeView, setActiveView] = useState<ActiveView>({
    kind: 'part',
    trackId: 'explorer',
    partId: 'explorer-1a',
  });
  const [embedTarget, setEmbedTarget] = useState<EmbedTarget | null>(null);

  const [progress, setProgress] = useState<LabProgress>({});
  const [verifications, setVerifications] = useState<Record<string, VerificationResult>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [previewSim, setPreviewSim] = useState<PreviewSimulationState>(DEFAULT_PREVIEW_SIM);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  }, []);

  const handleChangeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    saveLocale(nextLocale);
  };

  // Keep activeTrackId and activeView valid if permissions restrict visible tracks
  useEffect(() => {
    if (tracks.length === 0) return;
    const hasActive = tracks.some((t) => t.id === activeTrackId);
    if (!hasActive) {
      const fallback = tracks[0];
      setActiveTrackId(fallback.id);
      if (activeView.kind === 'part') {
        setActiveView({ kind: 'part', trackId: fallback.id, partId: fallback.parts[0].id });
      }
    }
  }, [tracks, activeTrackId, activeView.kind]);

  // Session clock
  useEffect(() => {
    const id = window.setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Load saved progress
  useEffect(() => {
    loadSavedProgress(extensionSDK).then((saved) => setProgress(saved));
  }, [extensionSDK]);

  const refreshLookerData = useCallback(async () => {
    setIsLoadingAssets(true);
    try {
      if (!sdk) {
        setUser(PREVIEW_USER);
        setDiscovered(PREVIEW_ASSETS);
        const saved = loadSavedAssetsSelection();
        const defaults = buildDefaultSelectedAssets(PREVIEW_ASSETS);
        setSelectedAssets({ ...defaults, ...(saved || {}) });
        return;
      }

      const [liveUser, liveAssets] = await Promise.all([
        fetchLiveUser(sdk),
        discoverLiveAssets(sdk),
      ]);
      setUser(liveUser);
      setDiscovered(liveAssets);

      const defaults = buildDefaultSelectedAssets(liveAssets);
      const saved = loadSavedAssetsSelection();
      const merged: SelectedAssets = {
        ...defaults,
        ...(saved || {}),
      };

      // Reconcile cascading hierarchy: Ensure Explore & Dashboard belong to selected Project
      if (merged.projectId) {
        const projExplores = liveAssets.explores.filter((e) => e.projectName === merged.projectId);
        if (
          projExplores.length > 0 &&
          !projExplores.some(
            (e) => e.modelName === merged.modelName && e.name === merged.exploreName
          )
        ) {
          merged.modelName = projExplores[0].modelName;
          merged.exploreName = projExplores[0].name;
          merged.exploreLabel = projExplores[0].label;
        }
        const projDashboards = liveAssets.dashboards.filter((d) =>
          d.projectNames.includes(merged.projectId)
        );
        if (!projDashboards.some((d) => d.id === merged.dashboardId)) {
          merged.dashboardId = projDashboards[0]?.id || '';
          merged.dashboardTitle = projDashboards[0]?.title || '';
        }
      }

      if (merged.modelName && merged.exploreName) {
        const fields = await fetchExploreFields(sdk, merged.modelName, merged.exploreName);
        merged.baseView = fields.baseView;
        merged.primaryKeyField = fields.primaryKeyField;
        merged.baseViewDimField = fields.baseViewDimField;
        merged.baseViewCountMeasure = fields.baseViewCountMeasure;
        merged.sampleJoin = fields.sampleJoin;
        merged.sampleDimensions = fields.dimensions;
        merged.sampleMeasures = fields.measures;
        merged.sampleDimensionRefs = fields.dimensionRefs;
        merged.sampleMeasureRefs = fields.measureRefs;
      }

      setSelectedAssets(merged);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error loading Looker metadata';
      showToast(`Could not load full Looker catalog: ${msg}`);
    } finally {
      setIsLoadingAssets(false);
    }
  }, [sdk, showToast]);

  // Initial data discovery
  useEffect(() => {
    refreshLookerData();
  }, [refreshLookerData]);

  const updateSelectedAssets = useCallback((next: SelectedAssets) => {
    setSelectedAssets(next);
    saveAssetsSelection(next);
  }, []);

  const handleChangeExplore = async (modelName: string, exploreName: string) => {
    const found = discovered.explores.find(
      (e) => e.modelName === modelName && e.name === exploreName
    );
    const fields = await fetchExploreFields(sdk, modelName, exploreName);
    const nextAssets: SelectedAssets = {
      ...selectedAssets,
      modelName,
      exploreName,
      exploreLabel: found?.label || exploreName,
      baseView: fields.baseView,
      primaryKeyField: fields.primaryKeyField,
      baseViewDimField: fields.baseViewDimField,
      baseViewCountMeasure: fields.baseViewCountMeasure,
      sampleJoin: fields.sampleJoin,
      sampleDimensions: fields.dimensions,
      sampleMeasures: fields.measures,
      sampleDimensionRefs: fields.dimensionRefs,
      sampleMeasureRefs: fields.measureRefs,
    };
    updateSelectedAssets(nextAssets);

    // If Split-Screen is currently showing an Explore, update it live!
    if (embedTarget?.kind === 'explore') {
      setEmbedTarget({
        kind: 'explore',
        modelName,
        exploreName,
        title: nextAssets.exploreLabel,
        path: `/explore/${modelName}/${exploreName}`,
      });
    }
    showToast(`Explore -> "${found?.label || exploreName}"`);
  };

  const handleChangeDashboard = (dashboardId: string) => {
    const found = discovered.dashboards.find((d) => d.id === dashboardId);
    const title = found?.title || `Dashboard #${dashboardId}`;
    updateSelectedAssets({
      ...selectedAssets,
      dashboardId,
      dashboardTitle: title,
    });
    if (embedTarget?.kind === 'dashboard' && dashboardId) {
      setEmbedTarget({
        kind: 'dashboard',
        id: dashboardId,
        title,
        path: `/dashboards/${dashboardId}`,
      });
    }
  };

  const handleChangeBoard = (boardId: string) => {
    const found = discovered.boards.find((b) => b.id === boardId);
    updateSelectedAssets({
      ...selectedAssets,
      boardId,
      boardTitle: found?.title || `Board #${boardId}`,
    });
  };

  const handleChangeProject = async (projectId: string) => {
    const foundProject = discovered.projects.find((p) => p.id === projectId);
    const projectExplores = discovered.explores.filter((e) => e.projectName === projectId);
    const projectDashboards = discovered.dashboards.filter((d) => d.projectNames.includes(projectId));

    const nextExplore = projectExplores[0];
    const nextDash = projectDashboards[0];

    let fields: {
      baseView: string;
      primaryKeyField: string;
      baseViewDimField?: string;
      baseViewCountMeasure?: string;
      sampleJoin?: SelectedAssets['sampleJoin'];
      dimensions: string[];
      measures: string[];
      dimensionRefs?: SelectedAssets['sampleDimensionRefs'];
      measureRefs?: SelectedAssets['sampleMeasureRefs'];
    } = {
      baseView: nextExplore?.name || 'orders',
      primaryKeyField: 'id',
      baseViewDimField: 'status',
      baseViewCountMeasure: 'count',
      sampleJoin: undefined,
      dimensions: ['created_month', 'category'],
      measures: ['count'],
    };

    if (nextExplore) {
      fields = await fetchExploreFields(sdk, nextExplore.modelName, nextExplore.name);
    }

    const nextAssets: SelectedAssets = {
      ...selectedAssets,
      projectId,
      projectName: foundProject?.name || projectId,
      modelName: nextExplore?.modelName || '',
      exploreName: nextExplore?.name || '',
      exploreLabel: nextExplore?.label || 'No Explore',
      baseView: fields.baseView,
      primaryKeyField: fields.primaryKeyField,
      baseViewDimField: fields.baseViewDimField,
      baseViewCountMeasure: fields.baseViewCountMeasure,
      sampleJoin: fields.sampleJoin,
      sampleDimensions: fields.dimensions,
      sampleMeasures: fields.measures,
      sampleDimensionRefs: fields.dimensionRefs,
      sampleMeasureRefs: fields.measureRefs,
      dashboardId: nextDash?.id || '',
      dashboardTitle: nextDash?.title || '',
    };

    updateSelectedAssets(nextAssets);

    // Keep Split-Screen synced with the newly selected project's assets
    if (embedTarget?.kind === 'dashboard') {
      if (nextDash) {
        setEmbedTarget({
          kind: 'dashboard',
          id: nextDash.id,
          title: nextDash.title,
          path: `/dashboards/${nextDash.id}`,
        });
      } else if (nextExplore) {
        setEmbedTarget({
          kind: 'explore',
          modelName: nextExplore.modelName,
          exploreName: nextExplore.name,
          title: nextExplore.label,
          path: `/explore/${nextExplore.modelName}/${nextExplore.name}`,
        });
      } else {
        setEmbedTarget(null);
      }
    } else if (embedTarget?.kind === 'explore') {
      if (nextExplore) {
        setEmbedTarget({
          kind: 'explore',
          modelName: nextExplore.modelName,
          exploreName: nextExplore.name,
          title: nextExplore.label,
          path: `/explore/${nextExplore.modelName}/${nextExplore.name}`,
        });
      } else {
        setEmbedTarget(null);
      }
    }

    showToast(
      `Project -> "${foundProject?.name || projectId}" (${projectExplores.length} Explores, ${projectDashboards.length} Dashboards)`
    );
  };

  const openInNewTab = (path: string) => {
    if (extensionSDK) {
      extensionSDK.openBrowserWindow(path, '_blank');
    } else {
      showToast(`Preview Mode: Inside Looker, opens "${path}" in Browser Tab 2.`);
    }
  };

  // Dashboard & Explore links open in Split-Screen right inside the same window;
  // Boards, Folders, LookML IDE, and Admin pages open in a new tab.
  const handleOpenLookerPath = (path: string) => {
    const dashMatch = path.match(/^\/dashboards\/([^/?#]+)/);
    if (dashMatch) {
      const dashId = dashMatch[1];
      const dash = discovered.dashboards.find((d) => d.id === dashId);
      setEmbedTarget({
        kind: 'dashboard',
        id: dashId,
        title: dash?.title || selectedAssets.dashboardTitle || `Dashboard #${dashId}`,
        path,
      });
      return;
    }

    const exploreMatch = path.match(/^\/explore\/([^/]+)\/([^/?#]+)/);
    if (exploreMatch) {
      const [, modelName, exploreName] = exploreMatch;
      const exp = discovered.explores.find(
        (e) => e.modelName === modelName && e.name === exploreName
      );
      setEmbedTarget({
        kind: 'explore',
        modelName,
        exploreName,
        title: exp?.label || selectedAssets.exploreLabel || exploreName,
        path,
      });
      return;
    }

    openInNewTab(path);
  };

  const handleOpenExternalUrl = (url: string) => {
    if (extensionSDK) {
      extensionSDK.openBrowserWindow(url, '_blank');
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleVerifySinglePart = async (partId: string) => {
    const track = tracks.find((t) => t.parts.some((p) => p.id === partId));
    const part = track?.parts.find((p) => p.id === partId);
    if (!part) return;

    setIsSyncing(true);
    try {
      const result = await runVerificationRule({
        ruleId: part.verificationRule,
        sdk,
        user,
        assets: selectedAssets,
        previewSim,
      });
      setVerifications((prev) => ({ ...prev, [partId]: result }));

      if (result.verified) {
        const updated: LabProgress = {
          ...progress,
          [partId]: {
            completed: true,
            mode: 'api',
            verifiedAt: result.checkedAt,
            evidence: result.evidence,
          },
        };
        setProgress(updated);
        await persistProgress(extensionSDK, updated);
        showToast(`Verified! +${part.points} ${ui.ptsUnit}`);
      } else {
        showToast(result.message);
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSyncAllStatus = async () => {
    setIsSyncing(true);
    try {
      const track = getTrackById(locale, activeTrackId);
      const nextProgress: LabProgress = { ...progress };
      const nextVerifications: Record<string, VerificationResult> = { ...verifications };
      let newlyVerified = 0;

      for (const part of track.parts) {
        if (part.verificationRule === 'manual_only') continue;
        const result = await runVerificationRule({
          ruleId: part.verificationRule,
          sdk,
          user,
          assets: selectedAssets,
          previewSim,
        });
        nextVerifications[part.id] = result;
        if (result.verified && !nextProgress[part.id]?.completed) {
          nextProgress[part.id] = {
            completed: true,
            mode: 'api',
            verifiedAt: result.checkedAt,
            evidence: result.evidence,
          };
          newlyVerified += 1;
        }
      }

      setVerifications(nextVerifications);
      setProgress(nextProgress);
      await persistProgress(extensionSDK, nextProgress);

      showToast(
        newlyVerified > 0
          ? `Sync complete: +${newlyVerified} step(s) verified!`
          : 'Sync complete.'
      );
    } finally {
      setIsSyncing(false);
    }
  };

  const handleToggleManualComplete = async (partId: string) => {
    const currentlyDone = Boolean(progress[partId]?.completed);
    const next: LabProgress = { ...progress };
    if (currentlyDone) {
      delete next[partId];
    } else {
      next[partId] = {
        completed: true,
        mode: 'manual',
        verifiedAt: new Date().toISOString(),
      };
    }
    setProgress(next);
    await persistProgress(extensionSDK, next);
  };

  const handleResetProgress = async () => {
    if (!window.confirm(ui.resetConfirm)) return;
    setProgress({});
    setVerifications({});
    await persistProgress(extensionSDK, {});
  };

  const handleSelectTrack = (trackId: TrackId) => {
    setActiveTrackId(trackId);
    const track = getTrackById(locale, trackId);
    const firstIncomplete = track.parts.find((p) => !progress[p.id]?.completed) ?? track.parts[0];
    setActiveView({ kind: 'part', trackId, partId: firstIncomplete.id });
  };

  const handleSelectPart = (trackId: TrackId, partId: string) => {
    setActiveTrackId(trackId);
    setActiveView({ kind: 'part', trackId, partId });
  };

  const renderMainContent = () => {
    if (activeView.kind === 'overview') {
      return (
        <LabOverview
          locale={locale}
          tracks={tracks}
          progress={progress}
          assets={selectedAssets}
          onStartTrack={handleSelectTrack}
          onOpenHowItWorks={() => setActiveView({ kind: 'how-it-works' })}
        />
      );
    }

    if (activeView.kind === 'how-it-works') {
      return <HowItWorks locale={locale} onBack={() => setActiveView({ kind: 'overview' })} />;
    }

    const track = getTrackById(locale, activeView.trackId);
    const partIndex = Math.max(
      0,
      track.parts.findIndex((p) => p.id === activeView.partId)
    );
    const part = track.parts[partIndex];

    return (
      <StepView
        locale={locale}
        track={track}
        part={part}
        partIndex={partIndex}
        totalParts={track.parts.length}
        assets={selectedAssets}
        user={effectiveUser}
        stepProgress={progress[part.id]}
        lastVerification={verifications[part.id]}
        isVerifying={isSyncing}
        onBackToOverview={() => setActiveView({ kind: 'overview' })}
        onOpenHowItWorks={() => setActiveView({ kind: 'how-it-works' })}
        onOpenLookerPath={handleOpenLookerPath}
        onOpenExternalUrl={handleOpenExternalUrl}
        onVerifyPart={() => handleVerifySinglePart(part.id)}
        onToggleManualComplete={() => handleToggleManualComplete(part.id)}
        onPrevPart={() => {
          if (partIndex > 0) {
            handleSelectPart(track.id, track.parts[partIndex - 1].id);
          }
        }}
        onNextPart={() => {
          if (partIndex < track.parts.length - 1) {
            handleSelectPart(track.id, track.parts[partIndex + 1].id);
          }
        }}
      />
    );
  };

  return (
    <div className={`app-shell ${embedTarget ? 'split-active' : ''}`}>
      <Sidebar
        user={effectiveUser}
        locale={locale}
        tracks={tracks}
        activeTrackId={activeTrackId}
        activeView={activeView}
        progress={progress}
        sessionSeconds={sessionSeconds}
        isSyncing={isSyncing}
        onChangeLocale={handleChangeLocale}
        onSelectOverview={() => setActiveView({ kind: 'overview' })}
        onSelectHowItWorks={() => setActiveView({ kind: 'how-it-works' })}
        onSelectTrack={handleSelectTrack}
        onSelectPart={handleSelectPart}
        onOpenPersonalFolder={() => openInNewTab(`/folders/${user.personalFolderId}`)}
        onSyncStatus={handleSyncAllStatus}
        onResetProgress={handleResetProgress}
      />

      <div className="main-pane">
        {isPreviewMode && (
          <div className="preview-banner">
            <div className="preview-banner-left">
              <FlaskConical size={14} />
              <span>{ui.previewBannerPrefix}</span>
            </div>
            <div className="preview-sim-toggles">
              <span style={{ fontSize: 11, fontWeight: 700, marginRight: 2 }}>Role:</span>
              {(['explorer', 'developer', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`sim-chip ${previewRole === r ? 'active' : ''}`}
                  onClick={() => setPreviewRole(r)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {r}
                </button>
              ))}
              <span style={{ color: '#d97706', margin: '0 2px' }}>|</span>
              {(
                [
                  ['hasConnectionAndProject', 'DB + Project'],
                  ['hasPersonalBoard', 'Personal Board'],
                  ['hasSavedLook', 'Saved Look'],
                  ['hasSavedDashboard', 'Saved Dashboard'],
                  ['inDevMode', 'Dev Mode'],
                  ['hasDevBranch', 'Git Branch'],
                  ['lookmlValidatedClean', '0 LookML Errors'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`sim-chip ${previewSim[key] ? 'active' : ''}`}
                  onClick={() =>
                    setPreviewSim((prev) => ({
                      ...prev,
                      [key]: !prev[key],
                    }))
                  }
                >
                  {previewSim[key] ? '✓ ' : '+ '}
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        <DataSelectorBar
          locale={locale}
          discovered={discovered}
          selected={selectedAssets}
          isLoadingAssets={isLoadingAssets}
          isPreviewMode={isPreviewMode}
          onChangeExplore={handleChangeExplore}
          onChangeDashboard={handleChangeDashboard}
          onChangeBoard={handleChangeBoard}
          onChangeProject={handleChangeProject}
          onRefreshAssets={refreshLookerData}
        />

        <div className={`workspace-split ${embedTarget ? 'split-active' : ''}`}>
          <main className="main-scroll">{renderMainContent()}</main>
          {embedTarget && (
            <EmbedWorkspacePane
              target={embedTarget}
              locale={locale}
              assets={selectedAssets}
              extensionSDK={extensionSDK}
              isPreviewMode={isPreviewMode}
              onSwitchTarget={setEmbedTarget}
              onOpenNewTab={openInNewTab}
              onClose={() => setEmbedTarget(null)}
            />
          )}
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export const LookerHostedApp: React.FC = () => {
  const { core40SDK, extensionSDK } = useContext(ExtensionContext);
  return <LabAppInner sdk={core40SDK} extensionSDK={extensionSDK} isPreviewMode={false} />;
};
