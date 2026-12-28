import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { installPreviewGuards } from './utilities/preview/previewMode';
import { installViewportVars } from './utilities/viewportVars';
import { isSplashActive, removeSplash } from './components/BrandSplash/splash';

// The branded splash (public/index.html) only stays on a store's home page; drop it everywhere else.
if (!isSplashActive()) removeSplash();

// Studio / preview links only (?studio or ?preview in the URL): block orders, tracking and saves
installPreviewGuards();

// --app-vh / --browser-bottom: the screen area really visible (older Samsung Internet draws its toolbar over the page)
installViewportVars();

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

