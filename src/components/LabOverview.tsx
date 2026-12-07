import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Code2, Compass, ShieldCheck, Users } from 'lucide-react';
import type { LabProgress, LabTrack, Locale, SelectedAssets, TrackId } from '../types/lab';
import { UI_STRINGS } from '../i18n/uiStrings';

interface LabOverviewProps {
  locale: Locale;
  tracks: LabTrack[];
  progress: LabProgress;
  assets: SelectedAssets;
  onStartTrack: (trackId: TrackId) => void;
  onOpenHowItWorks: () => void;
}

export const LabOverview: React.FC<LabOverviewProps> = ({
  locale,
  tracks,
  progress,
  assets,
  onStartTrack,
  onOpenHowItWorks,
}) => {
  const ui = UI_STRINGS[locale];

  return (
    <div className="content-container">
      <div className="card">
        <div className="track-banner-pills">
          <span className="pill pill-blue">{ui.overviewHeroBadge1}</span>
          <span className="pill pill-emerald">{ui.overviewHeroBadge2}</span>
        </div>
        <h1 className="track-title">{ui.overviewTitle}</h1>
        <p className="prose" style={{ marginBottom: 10 }}>
          {ui.overviewBody}
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: 12, color: '#475569' }}>
          <span>
            {ui.activeExplore}: <strong>{assets.exploreLabel}</strong>
          </span>
          <span>·</span>
          <span>
            {ui.activeProject}: <strong>{assets.projectName}</strong>
          </span>
          <span>·</span>
          <button
            type="button"
            className="text-link-btn"
            style={{ padding: 0, fontSize: 12 }}
            onClick={onOpenHowItWorks}
          >
            {ui.howVerificationLink}
          </button>
        </div>
      </div>

      <div className="overview-grid">
        {tracks.map((track) => {
          const earned = track.parts.reduce(
            (sum, p) => sum + (progress[p.id]?.completed ? p.points : 0),
            0
          );
          const completedCount = track.parts.filter((p) => progress[p.id]?.completed).length;
          const pct = Math.round((earned / track.totalPoints) * 100);
          const accentHex =
            track.accentColor === 'indigo'
              ? '#4f46e5'
              : track.accentColor === 'emerald'
              ? '#059669'
              : '#1a73e8';
          const pillClass =
            track.accentColor === 'indigo'
              ? 'pill-indigo'
              : track.accentColor === 'emerald'
              ? 'pill-emerald'
              : 'pill-blue';

          return (
            <div key={track.id} className="track-card">
              <div className="track-banner-pills">
                <span className={`pill ${pillClass}`}>
                  {track.id === 'developer' ? (
                    <Code2 size={12} />
                  ) : track.id === 'admin' ? (
                    <ShieldCheck size={12} />
                  ) : (
                    <Compass size={12} />
                  )}
                  {track.badgeLabel}
                </span>
                <span className="pill pill-slate">
                  <Clock size={11} />
                  {track.durationLabel}
                </span>
              </div>

              <h2 className="part-title" style={{ marginTop: 4 }}>
                {track.title}
              </h2>
              <p className="prose" style={{ flex: 1 }}>
                {track.description}
              </p>

              <div style={{ fontSize: 12, color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={13} />
                <span>{track.audienceLabel}</span>
              </div>

              <div className="track-card-progress-bar">
                <div
                  className={`track-card-progress-fill ${track.accentColor}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12,
                  color: '#475569',
                  marginBottom: 14,
                }}
              >
                <span>
                  {completedCount} / {track.parts.length} {ui.partsCompleted}
                </span>
                <strong>
                  {earned} / {track.totalPoints} {ui.ptsUnit} ({pct}%)
                </strong>
              </div>

              <ul
                style={{
                  listStyle: 'none',
                  margin: '0 0 16px',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                {track.parts.map((part) => {
                  const done = Boolean(progress[part.id]?.completed);
                  return (
                    <li
                      key={part.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        fontSize: 12,
                        color: done ? '#059669' : '#334155',
                      }}
                    >
                      <CheckCircle2 size={13} color={done ? '#059669' : '#cbd5e1'} />
                      <span>{part.sidebarTitle}</span>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                className="btn btn-primary"
                style={{
                  justifyContent: 'center',
                  background: accentHex,
                  borderColor: accentHex,
                }}
                onClick={() => onStartTrack(track.id)}
              >
                {completedCount > 0 ? ui.continueTrack : ui.startTrack}
                <ArrowRight size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
