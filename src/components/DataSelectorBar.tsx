import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Database, RefreshCw } from 'lucide-react';
import type { DiscoveredAssets, Locale, SelectedAssets } from '../types/lab';
import { UI_STRINGS } from '../i18n/uiStrings';

interface DataSelectorBarProps {
  locale: Locale;
  discovered: DiscoveredAssets;
  selected: SelectedAssets;
  isLoadingAssets: boolean;
  isPreviewMode: boolean;
  onChangeExplore: (modelName: string, exploreName: string) => void;
  onChangeDashboard: (dashboardId: string) => void;
  onChangeBoard: (boardId: string) => void;
  onChangeProject: (projectId: string) => void;
  onRefreshAssets: () => void;
}

export const DataSelectorBar: React.FC<DataSelectorBarProps> = ({
  locale,
  discovered,
  selected,
  isLoadingAssets,
  isPreviewMode,
  onChangeExplore,
  onChangeDashboard,
  onChangeBoard,
  onChangeProject,
  onRefreshAssets,
}) => {
  const [expanded, setExpanded] = useState(true);
  const ui = UI_STRINGS[locale];
  const selectedExploreKey = `${selected.modelName}::${selected.exploreName}`;

  const emptyTexts = {
    en: { noExplores: 'No Explores in this project', noDashboards: 'No Dashboards in this project' },
    ko: { noExplores: '이 프로젝트에 Explore 없음', noDashboards: '이 프로젝트에 대시보드 없음' },
    th: { noExplores: 'ไม่มี Explore ในโปรเจกต์นี้', noDashboards: 'ไม่มีแดชบอร์ดในโปรเจกต์นี้' },
  }[locale];

  // Strictly cascade Explores & Dashboards by selected LookML Project
  const filteredExplores = useMemo(() => {
    if (!selected.projectId) return discovered.explores;
    return discovered.explores.filter((e) => e.projectName === selected.projectId);
  }, [discovered.explores, selected.projectId]);

  const filteredDashboards = useMemo(() => {
    if (!selected.projectId) return discovered.dashboards;
    return discovered.dashboards.filter((d) => d.projectNames.includes(selected.projectId));
  }, [discovered.dashboards, selected.projectId]);

  return (
    <div className="data-bar">
      <div className="data-bar-inner">
        <div className="data-bar-top">
          <div className="data-bar-title">
            <Database size={14} color="#1a73e8" />
            <span>{ui.dataBarTitle}</span>
            <span className="data-bar-badge">
              {isPreviewMode ? ui.simulatedInstance : ui.liveLookerApi}
            </span>
            {!expanded && (
              <span style={{ color: '#64748b', fontWeight: 400, fontSize: 11.5 }}>
                · <strong>{selected.projectName}</strong> → <strong>{selected.exploreLabel}</strong>
              </span>
            )}
          </div>
          <div className="data-bar-actions">
            <button
              type="button"
              className="data-bar-toggle"
              onClick={onRefreshAssets}
              disabled={isLoadingAssets}
            >
              <RefreshCw size={12} />
              {isLoadingAssets ? ui.scanning : ui.refresh}
            </button>
            <button
              type="button"
              className="data-bar-toggle"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? (
                <>
                  {ui.hide} <ChevronUp size={13} />
                </>
              ) : (
                <>
                  {ui.configureData} <ChevronDown size={13} />
                </>
              )}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="data-bar-grid">
            {/* 1. LookML Project (Parent Filter) */}
            <div className="data-field">
              <label htmlFor="select-project">1. {ui.projectLabel}</label>
              <select
                id="select-project"
                value={selected.projectId}
                onChange={(e) => onChangeProject(e.target.value)}
              >
                {discovered.projects.length === 0 && <option value="">—</option>}
                {discovered.projects.map((p) => {
                  const expCount = discovered.explores.filter((e) => e.projectName === p.id).length;
                  return (
                    <option key={p.id} value={p.id}>
                      {p.name} {expCount > 0 ? `(${expCount})` : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* 2. Explore (Filtered by Project) */}
            <div className="data-field">
              <label htmlFor="select-explore">
                2. {ui.exploreLabel} ({filteredExplores.length})
              </label>
              <select
                id="select-explore"
                value={filteredExplores.length > 0 ? selectedExploreKey : ''}
                disabled={filteredExplores.length === 0}
                onChange={(e) => {
                  const [m, exp] = e.target.value.split('::');
                  if (m && exp) onChangeExplore(m, exp);
                }}
              >
                {filteredExplores.length === 0 ? (
                  <option value="">{emptyTexts.noExplores}</option>
                ) : (
                  filteredExplores.map((exp) => {
                    const key = `${exp.modelName}::${exp.name}`;
                    return (
                      <option key={key} value={key}>
                        {exp.modelLabel} / {exp.label}
                      </option>
                    );
                  })
                )}
              </select>
            </div>

            {/* 3. Reference Dashboard (Filtered by Project) */}
            <div className="data-field">
              <label htmlFor="select-dashboard">
                3. {ui.dashboardLabel} ({filteredDashboards.length})
              </label>
              <select
                id="select-dashboard"
                value={filteredDashboards.some((d) => d.id === selected.dashboardId) ? selected.dashboardId : ''}
                disabled={filteredDashboards.length === 0}
                onChange={(e) => onChangeDashboard(e.target.value)}
              >
                {filteredDashboards.length === 0 ? (
                  <option value="">{emptyTexts.noDashboards}</option>
                ) : (
                  filteredDashboards.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title} (#{d.id})
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* 4. Curated Board (Instance-wide) */}
            <div className="data-field">
              <label htmlFor="select-board">4. {ui.boardLabel}</label>
              <select
                id="select-board"
                value={selected.boardId}
                onChange={(e) => onChangeBoard(e.target.value)}
              >
                {discovered.boards.length === 0 && <option value="">—</option>}
                {discovered.boards.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} (#{b.id})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
