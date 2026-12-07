import React from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Compass,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Home,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import type { LabProgress, LabTrack, Locale, LookerUser, TrackId } from '../types/lab';
import { LOCALE_OPTIONS, UI_STRINGS } from '../i18n/uiStrings';

export type ActiveView =
  | { kind: 'overview' }
  | { kind: 'how-it-works' }
  | { kind: 'part'; trackId: TrackId; partId: string };

interface SidebarProps {
  user: LookerUser;
  locale: Locale;
  tracks: LabTrack[];
  activeTrackId: TrackId;
  activeView: ActiveView;
  progress: LabProgress;
  sessionSeconds: number;
  isSyncing: boolean;
  onChangeLocale: (locale: Locale) => void;
  onSelectOverview: () => void;
  onSelectHowItWorks: () => void;
  onSelectTrack: (trackId: TrackId) => void;
  onSelectPart: (trackId: TrackId, partId: string) => void;
  onOpenPersonalFolder: () => void;
  onSyncStatus: () => void;
  onResetProgress: () => void;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  locale,
  tracks,
  activeTrackId,
  activeView,
  progress,
  sessionSeconds,
  isSyncing,
  onChangeLocale,
  onSelectOverview,
  onSelectHowItWorks,
  onSelectTrack,
  onSelectPart,
  onOpenPersonalFolder,
  onSyncStatus,
  onResetProgress,
}) => {
  const ui = UI_STRINGS[locale];
  const activeTrack = tracks.find((t) => t.id === activeTrackId) ?? tracks[0];

  const getTrackScore = (track: LabTrack) =>
    track.parts.reduce((sum, p) => sum + (progress[p.id]?.completed ? p.points : 0), 0);

  const activeScore = getTrackScore(activeTrack);
  const activePct = Math.round((activeScore / activeTrack.totalPoints) * 100);

  const ringRadius = 19;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (activePct / 100) * ringCircumference;
  const ringColor =
    activeTrack.accentColor === 'indigo'
      ? '#4f46e5'
      : activeTrack.accentColor === 'emerald'
      ? '#059669'
      : '#1a73e8';

  return (
    <aside className="sidebar">
      <div className="sidebar-header" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <div className="sidebar-logo">
            <GraduationCap size={19} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="sidebar-brand-title">{ui.appTitle}</div>
            <div className="sidebar-brand-user" title={user.displayName}>
              {user.displayName} ·{' '}
              <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>
                {user.capabilities.roleTier}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Language Switcher Row */}
      <div style={{ padding: '0 14px 10px', display: 'flex', justifyContent: 'flex-start' }}>
        <div className="lang-switcher" role="group" aria-label="Language">
          {LOCALE_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              className={`lang-btn ${locale === opt.code ? 'active' : ''}`}
              onClick={() => onChangeLocale(opt.code)}
              title={opt.nativeLabel}
            >
              {opt.nativeLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Circular Progress Card */}
      <div className="progress-card">
        <div className="progress-ring-wrap">
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={ringRadius} fill="none" stroke="#e2e8f0" strokeWidth="4" />
            <circle
              cx="24"
              cy="24"
              r={ringRadius}
              fill="none"
              stroke={ringColor}
              strokeWidth="4"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
              transform="rotate(-90 24 24)"
              style={{ transition: 'stroke-dashoffset 0.35s ease' }}
            />
          </svg>
          <div className="progress-ring-text">{activePct}%</div>
        </div>
        <div className="progress-meta">
          <div className={`progress-track-label ${activeTrack.accentColor}`}>
            {activeTrack.sectionLabel} {ui.scoreSuffix}
          </div>
          <div className="progress-score">
            {activeScore} / {activeTrack.totalPoints} {ui.ptsUnit}
          </div>
          <div className="progress-timer">
            <Clock size={11} />
            {ui.sessionLabel} {formatDuration(sessionSeconds)}
          </div>
        </div>
      </div>

      {/* Personal Folder Quick Link */}
      <div className="personal-folder-pill">
        <div className="personal-folder-left">
          <FolderOpen size={13} />
          <span>{ui.personalFolder}</span>
        </div>
        <div className="personal-folder-right">
          <span className="folder-id-tag">#{user.personalFolderId || '—'}</span>
          <button
            type="button"
            className="folder-open-btn"
            onClick={onOpenPersonalFolder}
            disabled={!user.personalFolderId}
          >
            {ui.openBtn}
          </button>
        </div>
      </div>

      {/* Scrollable Navigation */}
      <div className="sidebar-scroll">
        <button
          type="button"
          className={`sidebar-nav-item ${activeView.kind === 'overview' ? 'active' : ''}`}
          onClick={onSelectOverview}
        >
          <Home size={14} />
          {ui.labOverview}
        </button>
        <button
          type="button"
          className={`sidebar-nav-item ${activeView.kind === 'how-it-works' ? 'active' : ''}`}
          onClick={onSelectHowItWorks}
        >
          <HelpCircle size={14} />
          {ui.howLabsWork}
        </button>

        {tracks.map((track) => {
          const trackScore = getTrackScore(track);
          const isTrackActive = activeTrackId === track.id;
          const headerClass = isTrackActive ? `active-${track.accentColor}` : '';

          return (
            <div key={track.id} className="sidebar-track-group">
              <div className="sidebar-section-eyebrow">{track.sectionLabel}</div>
              <button
                type="button"
                className={`sidebar-track-header ${headerClass}`}
                onClick={() => onSelectTrack(track.id)}
              >
                <span className="sidebar-track-header-left">
                  {track.id === 'developer' ? (
                    <Code2 size={14} />
                  ) : track.id === 'admin' ? (
                    <ShieldCheck size={14} />
                  ) : (
                    <Compass size={14} />
                  )}
                  <span>{track.badgeLabel}</span>
                </span>
                <span className="sidebar-track-pts">
                  {trackScore}/{track.totalPoints}
                </span>
              </button>

              {isTrackActive && (
                <div className="sidebar-part-list">
                  {track.parts.map((part) => {
                    const isDone = Boolean(progress[part.id]?.completed);
                    const isSelected = activeView.kind === 'part' && activeView.partId === part.id;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        className={`sidebar-part-btn ${isSelected ? 'active' : ''} ${track.accentColor}`}
                        onClick={() => onSelectPart(track.id, part.id)}
                      >
                        <span className={`part-status-icon ${isDone ? 'done' : ''}`}>
                          {isDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div className="sidebar-part-title">{part.sidebarTitle}</div>
                          <div className="sidebar-part-meta">
                            {part.durationMins} {ui.minsUnit} · {part.points} {ui.ptsUnit}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-footer-btn primary"
          onClick={onSyncStatus}
          disabled={isSyncing}
        >
          <RefreshCw size={12} />
          {isSyncing ? ui.syncing : ui.syncStatus}
        </button>
        <button type="button" className="sidebar-footer-btn" onClick={onResetProgress}>
          <RotateCcw size={12} />
          {ui.resetProgress}
        </button>
      </div>
    </aside>
  );
};
