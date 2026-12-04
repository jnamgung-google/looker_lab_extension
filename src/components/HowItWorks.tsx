import React from 'react';
import { ArrowLeft, Database, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';
import type { Locale } from '../types/lab';
import { UI_STRINGS } from '../i18n/uiStrings';

interface HowItWorksProps {
  locale: Locale;
  onBack: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ locale, onBack }) => {
  const ui = UI_STRINGS[locale];
  const icons = [
    <Database key="db" size={14} color="#1a73e8" />,
    <ExternalLink key="ext" size={14} color="#1a73e8" />,
    <RefreshCw key="sync" size={14} color="#059669" />,
    <ShieldCheck key="shield" size={14} color="#4f46e5" />,
  ];

  return (
    <div className="content-container">
      <div className="top-nav-row">
        <button type="button" className="text-link-btn" onClick={onBack}>
          <ArrowLeft size={13} />
          {ui.backToOverview}
        </button>
      </div>

      <div className="card">
        <h1 className="track-title">{ui.howTitle}</h1>
        <p className="prose">{ui.howIntro}</p>

        <ol className="walkthrough-list" style={{ marginTop: 18 }}>
          {ui.howSteps.map((step, idx) => (
            <li key={idx} className="walkthrough-item">
              <span className="walkthrough-num">{idx + 1}</span>
              <div className="walkthrough-content">
                <div className="walkthrough-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {icons[idx]}
                  {step.title}
                </div>
                <div className="walkthrough-body">{step.body}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
