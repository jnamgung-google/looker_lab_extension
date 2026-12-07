import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  PlayCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import type {
  LabPart,
  LabTrack,
  Locale,
  LookerUser,
  SelectedAssets,
  StepProgress,
  VerificationResult,
} from '../types/lab';
import { UI_STRINGS } from '../i18n/uiStrings';

interface StepViewProps {
  locale: Locale;
  track: LabTrack;
  part: LabPart;
  partIndex: number;
  totalParts: number;
  assets: SelectedAssets;
  user: LookerUser;
  stepProgress?: StepProgress;
  lastVerification?: VerificationResult;
  isVerifying: boolean;
  onBackToOverview: () => void;
  onOpenHowItWorks: () => void;
  onOpenLookerPath: (path: string) => void;
  onOpenExternalUrl: (url: string) => void;
  onVerifyPart: () => void;
  onToggleManualComplete: () => void;
  onPrevPart: () => void;
  onNextPart: () => void;
}

export const StepView: React.FC<StepViewProps> = ({
  locale,
  track,
  part,
  partIndex,
  totalParts,
  assets,
  user,
  stepProgress,
  lastVerification,
  isVerifying,
  onBackToOverview,
  onOpenHowItWorks,
  onOpenLookerPath,
  onOpenExternalUrl,
  onVerifyPart,
  onToggleManualComplete,
  onPrevPart,
  onNextPart,
}) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const ui = UI_STRINGS[locale];

  const actions = part.buildActions(assets, user, locale);
  const walkthrough = part.buildWalkthrough(assets, user, locale);
  const isCompleted = Boolean(stepProgress?.completed);
  const pillClass =
    track.accentColor === 'indigo'
      ? 'pill-indigo'
      : track.accentColor === 'emerald'
      ? 'pill-emerald'
      : 'pill-blue';

  const handleCopy = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Ignore clipboard errors in restricted iframes
    }
  };

  return (
    <div className="content-container">
      {/* Top Bar */}
      <div className="top-nav-row">
        <button type="button" className="text-link-btn" onClick={onBackToOverview}>
          <ArrowLeft size={13} />
          {ui.backToOverview}
        </button>
        <button type="button" className="text-link-btn" onClick={onOpenHowItWorks}>
          <HelpCircle size={13} />
          {ui.howLabsWork}
        </button>
      </div>

      {/* Track Header Card */}
      <div className="card">
        <div className="track-banner-pills">
          <span className={`pill ${pillClass}`}>
            {track.badgeLabel}
          </span>
          <span className="pill pill-slate">
            <Clock size={11} />
            {track.durationLabel}
          </span>
          <span className="pill pill-emerald">
            <Users size={11} />
            {track.audienceLabel}
          </span>
        </div>
        <h1 className="track-title">{track.title}</h1>
        <p className="track-subtitle">{track.subtitle}</p>
      </div>

      {/* Part Content Card */}
      <div className="card">
        <div className="part-header-row">
          <span className={`part-eyebrow ${track.accentColor}`}>
            {part.shortLabel} · {part.durationMins} {ui.minsUnit.toUpperCase()}
          </span>
          <span className={`points-pill ${isCompleted ? 'earned' : ''}`}>
            {isCompleted ? `✓ ${part.points} ${ui.ptsEarned}` : `${part.points} ${ui.ptsUnit}`}
          </span>
        </div>

        <h2 className="part-title">{part.title}</h2>
        <p className="part-summary">{part.summary}</p>

        <h3 className="section-heading">{part.goalHeading}</h3>
        <p className="prose">{part.goalBody}</p>

        {/* Concept Visual Flow */}
        {part.conceptVisual && (
          <div className="concept-box">
            <div className="concept-header">
              <span className="concept-tag">{ui.conceptVisualTag}</span>
              <span className="concept-title">{part.conceptVisual.title}</span>
            </div>
            <div className="concept-flow">
              {part.conceptVisual.stages.map((stage, idx) => (
                <React.Fragment key={stage.stepNumber}>
                  <div className={`concept-stage accent-${stage.accent}`}>
                    <div className="concept-stage-eyebrow">
                      {stage.stepNumber}. {stage.eyebrow}
                    </div>
                    <div className="concept-stage-title">{stage.title}</div>
                    <ul>
                      {stage.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  {idx < part.conceptVisual!.stages.length - 1 && (
                    <div className="concept-arrow">
                      <ArrowRight size={15} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="concept-footnote">{part.conceptVisual.footnote}</p>
          </div>
        )}

        {/* Quick Reference Table */}
        {part.quickReference && (
          <>
            <h3 className="section-heading">{part.quickReference.title}</h3>
            <div className="ref-table-wrap">
              <table className="ref-table">
                <thead>
                  <tr>
                    {part.quickReference.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {part.quickReference.rows.map((row) => (
                    <tr key={row.objectName}>
                      <td>{row.objectName}</td>
                      <td>{row.whatItIs}</td>
                      <td>{row.whenToUseIt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Deep-Link Action Buttons */}
        {actions.length > 0 && (
          <div className="action-links-row">
            {actions.map((act) => (
              <button
                key={act.label}
                type="button"
                className={`action-link-btn ${act.variant === 'primary' ? 'primary' : ''}`}
                onClick={() => onOpenLookerPath(act.path)}
              >
                {act.label}
                <ExternalLink size={13} />
              </button>
            ))}
          </div>
        )}

        {/* Hands-On Walkthrough */}
        <h3 className="section-heading">{ui.walkthroughHeading}</h3>
        <ol className="walkthrough-list">
          {walkthrough.map((step, idx) => (
            <li key={idx} className="walkthrough-item">
              <span className="walkthrough-num">{idx + 1}</span>
              <div className="walkthrough-content">
                <div className="walkthrough-title">{step.title}</div>
                <div className="walkthrough-body">{step.body}</div>
                {step.codeSnippet && (
                  <div className="code-block">
                    <div className="code-block-header">
                      <span>{step.codeSnippet.filename || step.codeSnippet.language}</span>
                      <button
                        type="button"
                        className="code-copy-btn"
                        onClick={() => handleCopy(step.codeSnippet!.code, idx)}
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check size={11} /> {ui.copied}
                          </>
                        ) : (
                          <>
                            <Copy size={11} /> {ui.copyLookml}
                          </>
                        )}
                      </button>
                    </div>
                    <pre>
                      <code>{step.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
                {step.tip && <div className="walkthrough-tip">{step.tip}</div>}
              </div>
            </li>
          ))}
        </ol>

        {/* Official Docs & Video Resources */}
        {part.resources.length > 0 && (
          <div className="resources-section">
            <h3 className="section-heading" style={{ marginTop: 0 }}>
              {ui.resourcesHeading}
            </h3>
            <div className="resources-grid">
              {part.resources.map((res) => {
                const kindLabel =
                  res.kind === 'video'
                    ? ui.resourceVideo
                    : res.kind === 'course'
                    ? ui.resourceCourse
                    : ui.resourceDoc;

                return (
                  <button
                    key={res.url}
                    type="button"
                    className="resource-card"
                    onClick={() => onOpenExternalUrl(res.url)}
                  >
                    <span className={`resource-icon ${res.kind}`}>
                      {res.kind === 'video' ? (
                        <PlayCircle size={15} />
                      ) : res.kind === 'course' ? (
                        <GraduationCap size={15} />
                      ) : (
                        <BookOpen size={15} />
                      )}
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="resource-meta">
                        {kindLabel} · {res.source}
                      </div>
                      <div className="resource-title">{res.title}</div>
                    </div>
                    <ExternalLink size={12} color="#64748b" style={{ flexShrink: 0, marginTop: 2 }} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Verification & Navigation Footer */}
        <div className="verify-box">
          {isCompleted ? (
            <div className="verify-status-banner success">
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <strong>
                  {stepProgress?.mode === 'api' ? ui.completedViaApi : ui.completedManual}
                </strong>
                {stepProgress?.evidence && (
                  <div style={{ marginTop: 2, fontSize: 12 }}>
                    {ui.evidenceLabel}: {stepProgress.evidence}
                  </div>
                )}
              </div>
            </div>
          ) : lastVerification ? (
            <div className={`verify-status-banner ${lastVerification.verified ? 'success' : 'warn'}`}>
              <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div>{lastVerification.message}</div>
                {lastVerification.evidence && (
                  <div style={{ marginTop: 2, fontSize: 11.5 }}>{lastVerification.evidence}</div>
                )}
              </div>
            </div>
          ) : (
            <div className="verify-status-banner info">
              <Sparkles size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>{part.verificationHint}</div>
            </div>
          )}

          <div className="verify-actions-row">
            <div className="verify-btn-group">
              {part.verificationRule !== 'manual_only' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onVerifyPart}
                  disabled={isVerifying}
                >
                  <RefreshCw size={13} />
                  {isVerifying ? ui.checkingApi : ui.verifyApiBtn}
                </button>
              )}
              <button
                type="button"
                className={`btn ${isCompleted ? '' : 'btn-emerald'}`}
                onClick={onToggleManualComplete}
              >
                <CheckCircle2 size={13} />
                {isCompleted ? ui.unmarkComplete : ui.markComplete}
              </button>
            </div>

            <div className="verify-btn-group">
              <button type="button" className="btn" onClick={onPrevPart} disabled={partIndex === 0}>
                <ArrowLeft size={13} />
                {ui.previous}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onNextPart}
                disabled={partIndex >= totalParts - 1}
              >
                {ui.nextPart}
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
