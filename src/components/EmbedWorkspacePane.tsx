import React, { useEffect, useRef, useState } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';
import type { ExtensionSDK } from '@looker/extension-sdk';
import { Compass, ExternalLink, LayoutDashboard, Maximize2, X } from 'lucide-react';
import type { Locale, SelectedAssets } from '../types/lab';

export type EmbedTarget =
  | { kind: 'dashboard'; id: string; title: string; path: string }
  | { kind: 'explore'; modelName: string; exploreName: string; title: string; path: string };

interface EmbedWorkspacePaneProps {
  target: EmbedTarget;
  locale: Locale;
  assets: SelectedAssets;
  extensionSDK: ExtensionSDK | null;
  isPreviewMode: boolean;
  onSwitchTarget: (next: EmbedTarget) => void;
  onOpenNewTab: (path: string) => void;
  onClose: () => void;
}

let embedInitializedForHost: string | null = null;

export const EmbedWorkspacePane: React.FC<EmbedWorkspacePaneProps> = ({
  target,
  locale,
  assets,
  extensionSDK,
  isPreviewMode,
  onSwitchTarget,
  onOpenNewTab,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const labels = {
    en: {
      liveDash: 'Live Dashboard',
      liveExplore: 'Live Explore',
      openNewTab: 'New Tab',
      close: 'Close Split-Screen',
      loading: 'Loading live Looker workspace...',
      previewTitle: 'Split-Screen Live Embed Preview',
      previewDesc:
        'Inside Looker, this right-hand pane embeds your live Dashboard or Explore via @looker/embed-sdk so you can follow the guide on the left without switching tabs.',
    },
    ko: {
      liveDash: '대시보드',
      liveExplore: 'Explore',
      openNewTab: '새 탭',
      close: '분할 화면 닫기',
      loading: '실시간 Looker 화면을 불러오는 중...',
      previewTitle: 'Split-Screen 실시간 임베드 프리뷰',
      previewDesc:
        'Looker 인스턴스에서는 오른쪽 영역에 실제 Looker 대시보드나 Explore가 바로 임베드되어, 왼쪽 가이드를 보면서 같은 창에서 바로 실습할 수 있습니다.',
    },
    th: {
      liveDash: 'แดชบอร์ด',
      liveExplore: 'Explore',
      openNewTab: 'แท็บใหม่',
      close: 'ปิดหน้าจอแบ่งส่วน',
      loading: 'กำลังโหลดหน้า Looker จริง...',
      previewTitle: 'พรีวิวโหมดแบ่งหน้าจอ (Split-Screen)',
      previewDesc:
        'เมื่อใช้งานจริงใน Looker แผงด้านขวานี้จะฝัง Dashboard หรือ Explore จริงผ่าน @looker/embed-sdk เพื่อให้คุณทำตามคู่มือด้านซ้ายได้ในหน้าต่างเดียวกัน',
    },
  }[locale];

  useEffect(() => {
    if (isPreviewMode || !extensionSDK) {
      setStatus('ready');
      setErrorMsg(null);
      return;
    }

    const hostUrl = extensionSDK.lookerHostData?.hostUrl;
    const container = containerRef.current;
    if (!hostUrl || !container) {
      setStatus('error');
      setErrorMsg('Looker host URL unavailable for embedding.');
      return;
    }

    let cancelled = false;
    setStatus('loading');
    setErrorMsg(null);
    container.innerHTML = '';

    try {
      if (embedInitializedForHost !== hostUrl) {
        LookerEmbedSDK.init(hostUrl);
        embedInitializedForHost = hostUrl;
      }

      const builder =
        target.kind === 'dashboard'
          ? LookerEmbedSDK.createDashboardWithId(target.id)
          : LookerEmbedSDK.createExploreWithId(`${target.modelName}/${target.exploreName}`);

      builder
        .appendTo(container)
        .withClassName('looker-embed-iframe')
        .build()
        .connect()
        .then(() => {
          if (!cancelled) setStatus('ready');
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setStatus('error');
            setErrorMsg(err instanceof Error ? err.message : 'Unable to connect embedded view.');
          }
        });
    } catch (err) {
      if (!cancelled) {
        setStatus('error');
        setErrorMsg(err instanceof Error ? err.message : 'Embed initialization failed.');
      }
    }

    return () => {
      cancelled = true;
      if (container) container.innerHTML = '';
    };
  }, [target, extensionSDK, isPreviewMode]);

  return (
    <section className="embed-pane" aria-label="Looker Embedded Workspace">
      <div className="embed-pane-header">
        <div className="embed-pane-title-wrap">
          <span className="embed-live-dot" />
          <span className="embed-pane-title" title={target.title}>
            {target.title}
          </span>
        </div>

        <div className="embed-pane-controls">
          {assets.dashboardId && (
            <button
              type="button"
              className={`embed-switch-btn ${target.kind === 'dashboard' ? 'active' : ''}`}
              onClick={() =>
                onSwitchTarget({
                  kind: 'dashboard',
                  id: assets.dashboardId,
                  title: assets.dashboardTitle,
                  path: `/dashboards/${assets.dashboardId}`,
                })
              }
            >
              <LayoutDashboard size={12} />
              {labels.liveDash}
            </button>
          )}
          <button
            type="button"
            className={`embed-switch-btn ${target.kind === 'explore' ? 'active' : ''}`}
            onClick={() =>
              onSwitchTarget({
                kind: 'explore',
                modelName: assets.modelName,
                exploreName: assets.exploreName,
                title: assets.exploreLabel,
                path: `/explore/${assets.modelName}/${assets.exploreName}`,
              })
            }
          >
            <Compass size={12} />
            {labels.liveExplore}
          </button>

          <button
            type="button"
            className="embed-icon-btn"
            onClick={() => onOpenNewTab(target.path)}
            title={labels.openNewTab}
          >
            <ExternalLink size={13} />
            <span>{labels.openNewTab}</span>
          </button>

          <button
            type="button"
            className="embed-icon-btn close"
            onClick={onClose}
            title={labels.close}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="embed-pane-body">
        {isPreviewMode ? (
          <div className="embed-preview-placeholder">
            <Maximize2 size={28} color="#1a73e8" />
            <h3>{labels.previewTitle}</h3>
            <p>{labels.previewDesc}</p>
            <div className="embed-preview-pill">
              Target: <code>{target.path}</code>
            </div>
          </div>
        ) : (
          <>
            {status === 'loading' && (
              <div className="embed-overlay-msg">{labels.loading}</div>
            )}
            {status === 'error' && (
              <div className="embed-overlay-msg">
                <p style={{ margin: '0 0 10px' }}>{errorMsg}</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenNewTab(target.path)}
                >
                  <ExternalLink size={13} />
                  {labels.openNewTab}
                </button>
              </div>
            )}
            <div ref={containerRef} className="embed-iframe-host" />
          </>
        )}
      </div>
    </section>
  );
};
