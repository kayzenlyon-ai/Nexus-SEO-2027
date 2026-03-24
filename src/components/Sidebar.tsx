import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Search, 
  Globe, 
  Target, 
  TrendingUp, 
  Database, 
  Eye, 
  BarChart3, 
  Layout as LayoutIcon, 
  Activity, 
  FileText, 
  Layers, 
  Sparkles, 
  Zap, 
  LineChart, 
  Shield, 
  PenTool, 
  Share2, 
  PieChart, 
  FolderOpen, 
  ClipboardList, 
  MapPin,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const categories = [
    {
      title: 'Analyse On-Page',
      tools: [
        { name: 'Audit SXO (Page)', path: '/audit', icon: <FileText size={18} /> },
        { name: 'Audit Stratégique', path: '/expert-audit', icon: <Sparkles size={18} />, isNew: true },
        { name: 'Keywords Explorer', path: '/keywords', icon: <Target size={18} /> },
        { name: 'GEO Explorer', path: '/geo-explorer', icon: <Sparkles size={18} />, isNew: true },
      ]
    },
    {
      title: 'Technique & Crawl',
      tools: [
        { name: 'Crawler SXO', path: '/crawler', icon: <Search size={18} /> },
        { name: 'PageSpeed & CWV', path: '/pagespeed', icon: <Zap size={18} /> },
        { name: 'Robots.txt', path: '/robots', icon: <Shield size={18} /> },
        { name: 'llms.txt', path: '/llmstxt', icon: <FileText size={18} /> },
      ]
    },
    {
      title: 'Contenu & IA',
      tools: [
        { name: 'Rédaction SXO (IA)', path: '/writer', icon: <PenTool size={18} /> },
        { name: 'AI Content Helper', path: '/content-helper', icon: <Sparkles size={18} /> },
        { name: 'Content Explorer', path: '/content-explorer', icon: <Search size={18} /> },
      ]
    },
    {
      title: 'Backlinks & Autorité',
      tools: [
        { name: 'Site Explorer', path: '/site-explorer', icon: <Globe size={18} /> },
        { name: 'Brand Radar', path: '/brand-radar', icon: <Eye size={18} /> },
      ]
    },
    {
      title: 'Reporting & Dashboard',
      tools: [
        { name: 'Dashboard', path: '/dashboard', icon: <PieChart size={18} /> },
        { name: 'Report Builder', path: '/report-builder', icon: <ClipboardList size={18} /> },
        { name: 'GSC Insights', path: '/gsc-insights', icon: <Database size={18} /> },
        { name: 'Rank Tracker', path: '/rank-tracker', icon: <TrendingUp size={18} /> },
      ]
    }
  ];

  return (
    <aside className="hidden lg:flex flex-col w-72 bg-bg-surface border-r border-border-main h-screen sticky top-0 pt-24 pb-10 px-6 overflow-y-auto custom-scrollbar">
      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category.title}>
            <h3 className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-3 px-3">{category.title}</h3>
            <nav className="space-y-0.5">
              {category.tools.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center justify-between group px-3 py-2 rounded-xl transition-all duration-200 ${
                      isActive 
                        ? 'bg-nexus-primary/10 text-nexus-primary border border-nexus-primary/20' 
                        : 'text-text-muted hover:text-text-main hover:bg-bg-main border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`${isActive ? 'text-nexus-primary' : 'text-text-muted group-hover:text-nexus-primary'} transition-colors`}>
                        {link.icon}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-medium">{link.name}</span>
                        {link.isNew && (
                          <span className="bg-nexus-primary text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-tighter">New</span>
                        )}
                      </div>
                    </div>
                    <ChevronRight 
                      size={14} 
                      className={`transition-all duration-300 ${isActive ? 'translate-x-0 opacity-100 text-nexus-primary' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} 
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
