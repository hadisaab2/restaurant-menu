import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { installPreviewGuards } from './utilities/preview/previewMode';

// Studio / preview links only (?studio or ?preview in the URL): block orders, tracking and saves
installPreviewGuards();

// Avoid "ResizeObserver loop completed with undelivered notifications" (benign; often from MUI/layout)
if (typeof window !== 'undefined' && window.ResizeObserver) {
  const OriginalResizeObserver = window.ResizeObserver;
  window.ResizeObserver = class extends OriginalResizeObserver {
    constructor(callback) {
      super((entries, observer) => {
        requestAnimationFrame(() => callback(entries, observer));
      });
    }
  };
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

