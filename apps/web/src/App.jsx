import React from 'react';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import FadeInSections from './components/FadeInSections';
import HomePage from './pages/HomePage';
import CareersPage from './pages/CareersPage';
import { CurrencyProvider } from './contexts/CurrencyContext';

// `Router` is swapped for StaticRouter by the build-time prerender (src/entry-server.jsx).
function App({ Router = BrowserRouter, routerProps }) {
    return (
        <CurrencyProvider>
            <Router {...routerProps}>
                <ScrollToTop />
                <FadeInSections />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/careers" element={<CareersPage />} />
                </Routes>
            </Router>
        </CurrencyProvider>
    );
}

export default App;
