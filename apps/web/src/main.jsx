import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';

const root = document.getElementById('root');
const app = <App />;

// The homepage ships prerendered HTML inside #root (see tools/prerender-home.mjs).
// Hydrate it in place so the content stays on screen. Other SPA routes such as
// /careers are served the same file, so render those from scratch instead.
if (root.hasAttribute('data-prerendered') && window.location.pathname.replace(/\/+$/, '') === '') {
	ReactDOM.hydrateRoot(root, app);
} else {
	root.removeAttribute('data-prerendered');
	document.documentElement.classList.remove('spa-route');
	ReactDOM.createRoot(root).render(app);
}
