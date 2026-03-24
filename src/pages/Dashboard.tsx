import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity,
  Globe,
  Search,
  Layout as LayoutIcon,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import ToolInfo from '../components/ToolInfo';

const Dashboard = () => {
  const stats = [
    { label: 'Trafic Organique', value: '12.4k', change: '+14%', trend: 'up', icon: <Users size={20} /> },
    { label: 'Mots-clés Top 3', value: '142', change: '+8', trend: 'up', icon: <Target size={20} /> },
    { label: 'Score SEO Moyen', value: '84/100', change: '-2%', trend: 'down', icon: <Activity size={20} /> },
    { label: 'Vitesse de Chargement', value: '1.2s', change: '-0.3s', trend: 'up', icon: <Zap size={20} /> },
  ];

  const projects = [
    { name: 'nexus-seo.app', health: 92, visibility: 'High', keywords: 450 },
    { name: 'client-immobilier.com', health: 78, visibility: 'Medium', keywords: 120 },
    { name: 'e-commerce-sport.fr', health: 64, visibility: 'Low', keywords: 85 },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-left mb-16">
        <ToolInfo 
          title="le Dashboard"
          description="Le Dashboard centralise toutes vos données SEO et GEO en un seul endroit. Suivez vos performances globales, l'état de santé de vos projets et l'évolution de votre visibilité sur les moteurs de recherche et les IA."
          benefit="Gagnez du temps en ayant une vue d'ensemble immédiate. Identifiez les priorités d'action en un coup d'œil pour maximiser votre impact digital."
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <LayoutIcon size={12} />
          <span>Tableau de Bord Stratégique</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          VOTRE PERFORMANCE <br />
          <span className="text-nexus-accent">DIGITALE.</span>
        </h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="premium-card p-8 group hover:border-nexus-accent transition-all duration-500"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-14 h-14 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-accent group-hover:bg-nexus-accent group-hover:text-white transition-all duration-500 shadow-sm">
                {stat.icon}
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.trend === 'up' ? 'text-nexus-success' : 'text-nexus-danger'}`}>
                {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-2">{stat.label}</h3>
            <p className="text-4xl font-black text-text-main tracking-tighter">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Projects List */}
        <div className="lg:col-span-8">
          <div className="premium-card p-8 md:p-10">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-black text-text-main uppercase tracking-tight">Projets Actifs</h3>
              <button className="text-[10px] font-black text-nexus-accent uppercase tracking-widest hover:underline">Voir tout</button>
            </div>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.name} className="flex flex-col md:flex-row items-center justify-between p-8 rounded-3xl border border-border-main hover:bg-bg-main transition-all group cursor-pointer shadow-sm">
                  <div className="flex items-center gap-6 mb-4 md:mb-0">
                    <div className="w-12 h-12 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform">
                      <Globe size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-text-main uppercase tracking-tight">{project.name}</h4>
                      <p className="text-[10px] text-text-muted font-black uppercase tracking-widest opacity-60">{project.keywords} mots-clés suivis</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-12">
                    <div className="text-right">
                      <p className="text-[10px] text-text-muted font-black uppercase tracking-widest mb-2">Santé</p>
                      <p className={`text-xl font-black ${project.health > 80 ? 'text-nexus-success' : project.health > 60 ? 'text-nexus-warning' : 'text-nexus-danger'}`}>{project.health}%</p>
                    </div>
                    <div className="text-right hidden md:block">
                      <p className="text-[10px] text-text-muted font-black uppercase tracking-widest mb-2">Visibilité</p>
                      <p className="text-xl font-black text-text-main uppercase tracking-tight">{project.visibility}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="lg:col-span-4 space-y-8">
          <div className="premium-card p-8 md:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-nexus-accent/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
            <h3 className="text-2xl font-black mb-8 relative z-10 uppercase tracking-tight text-text-main">Actions Rapides</h3>
            <div className="space-y-4 relative z-10">
              <button className="w-full flex items-center justify-between p-5 bg-bg-main hover:bg-bg-surface rounded-2xl transition-all group/btn border border-border-main shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest text-text-main">Nouvel Audit SEO</span>
                <Search size={18} className="text-nexus-accent group-hover/btn:translate-x-1 transition-transform" />
              </button>
              <button className="w-full flex items-center justify-between p-5 bg-bg-main hover:bg-bg-surface rounded-2xl transition-all group/btn border border-border-main shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest text-text-main">Analyse GEO Brand</span>
                <Sparkles size={18} className="text-nexus-accent group-hover/btn:translate-x-1 transition-transform" />
              </button>
              <button className="btn-primary w-full py-6 text-[10px] uppercase tracking-widest mt-4">
                <span>Générer Rapport</span>
                <TrendingUp size={18} />
              </button>
            </div>
          </div>

          <div className="premium-card p-8 md:p-10 bg-nexus-accent/5 border-nexus-accent/20">
            <h3 className="text-[10px] font-black text-nexus-accent uppercase tracking-[0.2em] mb-8">Alertes Stratégiques</h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-nexus-danger mt-1.5 shrink-0 shadow-[0_0_10px_rgba(239,68,68,0.4)]" />
                <p className="text-xs text-text-muted leading-relaxed font-medium">
                  <span className="font-black text-text-main uppercase tracking-tight">nexus-seo.app</span> : Baisse de 12% de citation sur Gemini.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-nexus-success mt-1.5 shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
                <p className="text-xs text-text-muted leading-relaxed font-medium">
                  <span className="font-black text-text-main uppercase tracking-tight">client-immobilier.com</span> : 5 nouveaux backlinks IA détectés.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
