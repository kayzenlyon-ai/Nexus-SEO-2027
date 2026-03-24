import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Audit from './pages/Audit';
import Keywords from './pages/Keywords';
import Serp from './pages/Serp';
import Crawler from './pages/Crawler';
import Robots from './pages/Robots';
import LLMsTxt from './pages/LLMsTxt';
import SerpComparator from './pages/SerpComparator';
import SEOWriter from './pages/SEOWriter';
import BulkAudit from './pages/BulkAudit';
import SEOComparison from './pages/SEOComparison';
import PageSpeed from './pages/PageSpeed';
import Terms from './pages/Terms';
import APIDoc from './pages/APIDoc';
import ExpertAudit from './pages/ExpertAudit';
import Dashboard from './pages/Dashboard';
import SiteExplorer from './pages/SiteExplorer';
import BrandRadar from './pages/BrandRadar';
import AIContentHelper from './pages/AIContentHelper';
import UseCase from './pages/UseCase';
import NotFound from './pages/NotFound';
import SEO from './components/SEO';
import CustomCursor from './components/CustomCursor';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';

// Placeholder for missing pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="bg-bg-main min-h-screen pt-20 lg:pt-8 pb-20 px-4 lg:pl-72 flex items-center justify-center">
    <div className="text-center glass-card p-12 max-w-lg w-full">
      <h1 className="text-4xl font-black text-text-main uppercase tracking-tighter mb-4">{title}</h1>
      <p className="text-text-muted font-medium uppercase tracking-widest text-[10px]">Outil en cours de déploiement...</p>
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'pricing',
        element: <Pricing />,
      },
      {
        path: 'audit',
        element: <Audit />,
      },
      {
        path: 'pagespeed',
        element: <PageSpeed />,
      },
      {
        path: 'keywords',
        element: <Keywords />,
      },
      {
        path: 'serp',
        element: <Serp />,
      },
      {
        path: 'crawler',
        element: <Crawler />,
      },
      {
        path: 'bulk',
        element: <BulkAudit />,
      },
      {
        path: 'comparison',
        element: <SEOComparison />,
      },
      {
        path: 'robots',
        element: <Robots />,
      },
      {
        path: 'llmstxt',
        element: <LLMsTxt />,
      },
      {
        path: 'serp-comparator',
        element: <SerpComparator />,
      },
      {
        path: 'writer',
        element: <SEOWriter />,
      },
      {
        path: 'content-helper',
        element: <AIContentHelper />,
      },
      {
        path: 'terms',
        element: <Terms />,
      },
      {
        path: 'api-doc',
        element: <APIDoc />,
      },
      {
        path: 'expert-audit',
        element: <ExpertAudit />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'site-explorer',
        element: <SiteExplorer />,
      },
      {
        path: 'brand-radar',
        element: <BrandRadar />,
      },
      {
        path: 'geo-explorer',
        element: <Placeholder title="GEO Explorer" />,
      },
      {
        path: 'rank-tracker',
        element: <Placeholder title="Rank Tracker" />,
      },
      {
        path: 'gsc-insights',
        element: <Placeholder title="GSC Insights" />,
      },
      {
        path: 'analytics',
        element: <Placeholder title="Web Analytics" />,
      },
      {
        path: 'content-explorer',
        element: <Placeholder title="Content Explorer" />,
      },
      {
        path: 'social-manager',
        element: <Placeholder title="Social Media Manager" />,
      },
      {
        path: 'portfolios',
        element: <Placeholder title="Portfolios" />,
      },
      {
        path: 'report-builder',
        element: <Placeholder title="Report Builder" />,
      },
      {
        path: 'gbp-monitor',
        element: <Placeholder title="GBP Monitor" />,
      },
      {
        path: 'use-case/:id',
        element: <UseCase />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <CustomCursor />
          <SEO />
          <RouterProvider router={router} />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
