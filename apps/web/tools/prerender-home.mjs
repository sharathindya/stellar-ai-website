// Build-time prerender for the homepage.
//
// Renders the real <App /> to static HTML with react-dom/server and writes it
// into <div id="root"> of the built index.html, and adds static <title>, meta
// description, canonical, Open Graph / Twitter tags and Organization JSON-LD to
// <head>. Crawlers and visitors without JavaScript therefore get the same
// homepage content that React shows. In the browser, src/main.jsx hydrates this
// markup on "/" and replaces it on other SPA routes such as /careers.
//
// Runs after "vite build" (see package.json "build"). Uses Vite's SSR loader so
// the JSX sources are compiled exactly as the client build sees them.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const webRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.resolve(webRoot, '../../dist/apps/web');
const indexPath = path.join(outDir, 'index.html');

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function main() {
    if (!existsSync(indexPath)) throw new Error(`prerender: ${indexPath} not found; run vite build first`);

    // The homepage reads window/localStorage while rendering; provide inert stand-ins for Node.
    const store = new Map();
    globalThis.localStorage = {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k),
    };
    globalThis.window = globalThis.window || globalThis;
    Object.assign(globalThis.window, {
        location: { origin: 'https://stellaragents.in', pathname: '/', href: 'https://stellaragents.in/', search: '', hash: '' },
        localStorage: globalThis.localStorage,
        addEventListener() {},
        removeEventListener() {},
        matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
        innerWidth: 1280,
        scrollTo() {},
    });

    // framer-motion checks `instanceof SVGElement` while rendering.
    globalThis.SVGElement = globalThis.SVGElement || class SVGElement {};
    globalThis.HTMLElement = globalThis.HTMLElement || class HTMLElement {};

    const vite = await createServer({
        root: webRoot,
        mode: 'production',
        logLevel: 'error',
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
    });

    try {
        const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
        const { SEO, COMPANY, organizationJsonLd } = await vite.ssrLoadModule('/src/content/company.js');
        const appHtml = render('/');

        let html = readFileSync(indexPath, 'utf8');

        const rootRe = /<div id="root"><\/div>/;
        if (!rootRe.test(html)) throw new Error('prerender: empty <div id="root"></div> not found in built index.html');
        html = html.replace(rootRe, `<div id="root" data-prerendered="/">${appHtml}</div>`);

        const head = [
            `<meta data-react-helmet="true" name="description" content="${escapeAttr(SEO.description)}" />`,
            `<link data-react-helmet="true" rel="canonical" href="${COMPANY.url}" />`,
            `<meta data-react-helmet="true" property="og:type" content="website" />`,
            `<meta data-react-helmet="true" property="og:site_name" content="${escapeAttr(COMPANY.brand)}" />`,
            `<meta data-react-helmet="true" property="og:title" content="${escapeAttr(SEO.title)}" />`,
            `<meta data-react-helmet="true" property="og:description" content="${escapeAttr(SEO.description)}" />`,
            `<meta data-react-helmet="true" property="og:url" content="${COMPANY.url}" />`,
            `<meta data-react-helmet="true" property="og:image" content="${SEO.image}" />`,
            `<meta data-react-helmet="true" name="twitter:card" content="summary_large_image" />`,
            `<meta data-react-helmet="true" name="twitter:title" content="${escapeAttr(SEO.title)}" />`,
            `<meta data-react-helmet="true" name="twitter:description" content="${escapeAttr(SEO.description)}" />`,
            `<meta data-react-helmet="true" name="twitter:image" content="${SEO.image}" />`,
            `<script type="application/ld+json">${JSON.stringify(organizationJsonLd()).replace(/</g, '\\u003c')}</script>`,
            // Other SPA routes (e.g. /careers) are served this same file by the host's fallback.
            // Hide the prerendered homepage before first paint there; main.jsx then renders that route.
            `<script>if(location.pathname.replace(/\\/+$/,'')!==''){document.documentElement.classList.add('spa-route')}</script>`,
            `<style>html.spa-route #root[data-prerendered]{visibility:hidden}</style>`,
        ].join('\n\t\t');

        if (!/<title><\/title>|<title>[^<]*<\/title>/.test(html)) throw new Error('prerender: <title> not found');
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(SEO.title)}</title>\n\t\t${head}`);

        writeFileSync(indexPath, html);
        console.log(`prerender: wrote homepage HTML (${appHtml.length} chars) and head tags into ${path.relative(webRoot, indexPath)}`);
    } finally {
        await vite.close();
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
