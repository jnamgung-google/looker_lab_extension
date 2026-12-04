import React from 'react';
import { createRoot } from 'react-dom/client';
import { ExtensionProvider } from '@looker/extension-sdk-react';
import { LabAppInner, LookerHostedApp } from './App';
import { isRunningInsideLooker } from './services/lookerService';
import './styles/app.css';

function mountApp() {
  let container = document.getElementById('root');
  if (!container) {
    container = document.createElement('div');
    container.id = 'root';
    container.style.height = '100%';
    document.body.style.margin = '0';
    document.body.style.height = '100%';
    document.body.appendChild(container);
  }

  const root = createRoot(container);
  const insideLooker = isRunningInsideLooker();

  if (insideLooker) {
    root.render(
      <ExtensionProvider
        loadingComponent={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
              color: '#475569',
              fontSize: 14,
            }}
          >
            Connecting to Looker Extension Framework...
          </div>
        }
      >
        <LookerHostedApp />
      </ExtensionProvider>
    );
  } else {
    root.render(<LabAppInner sdk={null} extensionSDK={null} isPreviewMode={true} />);
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
