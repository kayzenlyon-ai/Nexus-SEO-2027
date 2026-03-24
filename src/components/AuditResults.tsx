import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  ArrowLeft, 
  Download, 
  Share2, 
  Zap, 
  Globe, 
  BarChart3, 
  Target, 
  Cpu,
  TrendingUp,
  ShieldCheck,
  MousePointer2,
  Database,
  Sparkles
} from 'lucide-react';
import { SEOAuditResult } from '../services/seoService';

interface AuditResultsProps {
  result: SEOAuditResult;
  onReset: () => void;
  auditType: 'classic' | 'dynamic';
}

const AuditResults: React.FC<AuditResultsProps> = ({ result, onReset, auditType }) => {
  const getStatusIcon = (status: 'pass' | 'fail' | 'warning') => {
    switch (status) {
      case 'pass': return <CheckCircle2 className="text-nexus-success" size={20} />;
      case 'fail': return <AlertCircle className="text-nexus-danger" size={20} />;
      case 'warning': return <AlertTriangle className="text-nexus-warning" size={20} />;
    }
  };

  const getImpactColor = (impact: 'high' | 'medium' | 'low') => {
    switch (impact) {
      case 'high': return 'bg-nexus-danger/10 text-nexus-danger border-nexus-danger/20';
      case 'medium': return 'bg-nexus-warning/10 text-nexus-warning border-nexus-warning/20';
      case 'low': return 'bg-nexus-success/10 text-nexus-success border-nexus-success/20';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-nexus-success';
    if (score >= 50) return 'text-nexus-warning';
    return 'text-nexus-danger';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-nexus-success';
    if (score >= 50) return 'bg-nexus-warning';
    return 'bg-nexus-danger';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto py-12 px-4 space-y-16"
    >
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-text-muted hover:text-nexus-accent transition-colors font-black text-[10px] uppercase tracking-[0.2em] group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Nouvel Audit
        </button>
        <div className="flex gap-4">
          <button className="p-4 bg-bg-surface rounded-2xl hover:bg-nexus-accent hover:text-white transition-all border border-border-main shadow-sm group">
            <Share2 size={20} className="group-hover:scale-110 transition-transform" />
          </button>
          <button className="p-4 bg-bg-surface rounded-2xl hover:bg-nexus-accent hover:text-white transition-all border border-border-main shadow-sm group">
            <Download size={20} className="group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Score Card */}
      <div className="premium-card p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-nexus-accent/5 blur-[120px] rounded-full -mr-40 -mt-40" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-8 mb-12">
              <div className="w-20 h-20 bg-bg-main rounded-[2rem] flex items-center justify-center border border-border-main shadow-lg shadow-black/5 text-nexus-accent">
                <Globe size={40} />
              </div>
              <div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-text-main uppercase leading-none">Rapport d'Audit <span className="text-nexus-accent">SXO</span></h2>
                <p className="text-nexus-accent font-black text-sm mt-4 flex items-center gap-3 uppercase tracking-widest">
                  <span className="w-2.5 h-2.5 rounded-full bg-nexus-accent animate-pulse" />
                  {result.url}
                </p>
              </div>
            </div>
            
            <p className="text-text-muted leading-relaxed mb-12 font-medium text-2xl max-w-3xl">
              {result.summary}
            </p>

            <div className="flex flex-wrap gap-6">
              <div className="px-6 py-3 rounded-2xl bg-bg-main border border-border-main text-[10px] font-black text-text-muted uppercase tracking-widest flex items-center gap-4 shadow-sm">
                <ShieldCheck size={16} className="text-nexus-success" />
                <span>Analyse du : <span className="text-text-main">{new Date().toLocaleDateString()}</span></span>
              </div>
              <div className="px-6 py-3 rounded-2xl bg-bg-main border border-border-main text-[10px] font-black text-text-muted uppercase tracking-widest flex items-center gap-4 shadow-sm">
                <Zap size={16} className="text-nexus-warning" />
                <span>Type : <span className="text-nexus-accent">{auditType}</span></span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center bg-bg-main/50 rounded-[3rem] p-12 border border-border-main shadow-inner relative group">
            <div className="absolute inset-0 bg-nexus-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem]" />
            <div className="relative w-64 h-64">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="20"
                  fill="transparent"
                  className="text-border-main/20"
                />
                <motion.circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={691}
                  initial={{ strokeDashoffset: 691 }}
                  animate={{ strokeDashoffset: 691 - (691 * result.score) / 100 }}
                  transition={{ duration: 2.5, ease: "circOut" }}
                  className={getScoreColor(result.score)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-8xl font-black tracking-tighter ${getScoreColor(result.score)}`}>{result.score}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted mt-4">Score Global</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {Object.entries(result.metrics).map(([key, value], i) => {
          const labels: Record<string, string> = {
            performance: 'Performance',
            seo: 'SEO Technique',
            accessibility: 'Accessibilité',
            bestPractices: 'Bonnes Pratiques',
            geoScore: 'Visibilité GEO',
            uxScore: 'Expérience UX',
            intentMatch: 'Intention Match',
            experienceScore: 'Score SXO'
          };
          return (
            <motion.div 
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="premium-card p-10 text-center group hover:border-nexus-accent/40 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-nexus-accent/5 blur-2xl rounded-full -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`text-6xl font-black mb-4 tracking-tighter transition-transform group-hover:scale-110 duration-500 ${getScoreColor(value)}`}>{value}%</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-10">{labels[key] || key}</div>
              <div className="relative h-2.5 bg-bg-main rounded-full overflow-hidden border border-border-main p-0.5 shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                  className={`absolute inset-y-0.5 left-0.5 rounded-full ${getScoreBg(value)} shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recommendations & Keywords */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-3xl font-black tracking-tighter text-text-main flex items-center gap-6 uppercase">
              <div className="w-12 h-12 bg-nexus-accent/10 rounded-2xl flex items-center justify-center text-nexus-accent shadow-lg shadow-nexus-accent/5">
                <Target size={24} />
              </div>
              Actions Prioritaires
            </h3>
            <div className="text-[10px] font-black text-text-muted uppercase tracking-widest bg-bg-surface px-6 py-3 rounded-2xl border border-border-main shadow-sm">
              {result.recommendations.length} Recommandations
            </div>
          </div>
          
          <div className="space-y-8">
            {result.recommendations.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="premium-card p-10 flex flex-col md:flex-row gap-10 items-start group hover:border-nexus-accent/40 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-nexus-accent/5 blur-3xl rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`shrink-0 px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border shadow-sm ${getImpactColor(rec.impact)}`}>
                  {rec.impact} Impact
                </div>
                <div className="flex-grow relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-nexus-accent shadow-[0_0_10px_rgba(208,2,27,0.4)]" />
                    <div className="text-[10px] text-nexus-accent font-black uppercase tracking-[0.2em]">{rec.category}</div>
                  </div>
                  <h4 className="text-2xl font-black mb-4 text-text-main tracking-tight group-hover:text-nexus-accent transition-colors uppercase leading-tight">{rec.title}</h4>
                  <p className="text-text-muted font-medium leading-relaxed text-lg opacity-80">{rec.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <h3 className="text-3xl font-black tracking-tighter text-text-main flex items-center gap-6 uppercase">
            <div className="w-12 h-12 bg-nexus-accent/10 rounded-2xl flex items-center justify-center text-nexus-accent shadow-lg shadow-nexus-accent/5">
              <BarChart3 size={24} />
            </div>
            Mots-clés
          </h3>
          <div className="premium-card overflow-hidden p-0">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-bg-main text-[10px] font-black uppercase tracking-[0.2em] text-text-muted border-b border-border-main">
                  <th className="p-8">Terme</th>
                  <th className="p-8">Pertinence</th>
                  <th className="p-8">Densité</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main">
                {result.keywords.slice(0, 10).map((kw, i) => (
                  <tr key={i} className="text-sm font-bold hover:bg-bg-main transition-colors group">
                    <td className="p-8 text-text-main group-hover:text-nexus-accent transition-colors uppercase tracking-tight">{kw.term}</td>
                    <td className="p-8 text-nexus-accent font-black">{kw.relevance}%</td>
                    <td className="p-8 text-text-muted opacity-60">{kw.density}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* GEO Analysis Section */}
      <div className="premium-card p-10 md:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-nexus-accent/5 blur-[150px] rounded-full -mr-40 -mt-40" />
        
        {auditType === 'classic' ? (
          <div className="relative z-10 text-center py-20">
            <div className="w-24 h-24 bg-bg-main rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-border-main shadow-inner relative group">
              <div className="absolute inset-0 bg-nexus-accent/5 rounded-[2.5rem] animate-pulse" />
              <Zap className="text-nexus-accent opacity-20 relative z-10" size={48} />
            </div>
            <h3 className="text-4xl font-black tracking-tighter mb-8 text-text-main uppercase">Analyse GEO non effectuée</h3>
            <p className="text-2xl text-text-muted font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
              L'analyse d'optimisation pour les moteurs de recherche génératifs (GEO) est disponible uniquement en mode <span className="text-nexus-accent font-black">Analyse Dynamique</span>.
            </p>
            <button 
              onClick={onReset}
              className="btn-primary px-12 py-6 text-base uppercase tracking-[0.2em] shadow-2xl shadow-nexus-accent/30"
            >
              Passer en mode Dynamique
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 relative z-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-8 mb-16">
                <div className="w-20 h-20 bg-nexus-accent rounded-[2rem] flex items-center justify-center shadow-2xl shadow-nexus-accent/30 text-white">
                  <Cpu size={40} />
                </div>
                <div>
                  <h3 className="text-4xl font-black tracking-tighter text-text-main uppercase leading-none">Optimisation IA (GEO)</h3>
                  <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em] mt-4">Diagnostic Generative Engine</p>
                </div>
              </div>
              
              <div className="space-y-16">
                <div>
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <span className="text-text-muted font-black uppercase tracking-[0.2em] text-[10px] block mb-2">AI Friendliness Score</span>
                      <h4 className="text-2xl font-black text-text-main uppercase tracking-tight">Potentiel de Citation</h4>
                    </div>
                    <span className={`text-6xl font-black tracking-tighter ${getScoreColor(result.geoAnalysis.aiFriendliness)}`}>{result.geoAnalysis.aiFriendliness}%</span>
                  </div>
                  <div className="w-full bg-bg-main h-4 rounded-full overflow-hidden border border-border-main p-1 shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.geoAnalysis.aiFriendliness}%` }}
                      transition={{ duration: 2, ease: "circOut" }}
                      className={`h-full rounded-full ${getScoreBg(result.geoAnalysis.aiFriendliness)} shadow-[0_0_15px_rgba(0,0,0,0.1)]`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-10 rounded-[2.5rem] bg-bg-main border border-border-main shadow-sm group hover:border-nexus-accent/40 transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                      <Database size={64} />
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-4">Données Structurées</div>
                    <div className="text-xl font-black text-text-main uppercase tracking-tight relative z-10">{result.geoAnalysis.structuredDataStatus}</div>
                  </div>
                  <div className="p-10 rounded-[2.5rem] bg-bg-main border border-border-main shadow-sm group hover:border-nexus-accent/40 transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                      <Sparkles size={64} />
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-4">Utilité du Contenu</div>
                    <div className="text-xl font-black text-text-main uppercase tracking-tight relative z-10">{result.geoAnalysis.contentUtility}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted mb-10 ml-2">Signaux d'Autorité IA</div>
              <div className="flex flex-wrap gap-4 mb-16">
                {result.geoAnalysis.authoritySignals.map((signal, i) => (
                  <div key={i} className="px-6 py-4 rounded-2xl bg-bg-main border border-border-main text-sm font-black hover:border-nexus-accent transition-all text-text-main uppercase tracking-tight cursor-default shadow-sm hover:shadow-md">
                    {signal}
                  </div>
                ))}
              </div>
              
              <div className="p-12 bg-nexus-accent rounded-[3rem] text-white shadow-[0_20px_50px_rgba(208,2,27,0.3)] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                  <TrendingUp size={160} />
                </div>
                <div className="relative z-10">
                  <h4 className="text-3xl font-black mb-6 tracking-tight uppercase leading-tight">Conseil NEXUS <br />Intelligence</h4>
                  <p className="font-medium text-lg leading-relaxed opacity-90">
                    Votre score GEO est prometteur. Pour maximiser vos chances d'être cité par Perplexity et Gemini, 
                    nous recommandons d'ajouter des citations d'experts et des données chiffrées vérifiables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sales Funnel CTA */}
      <div className="premium-card text-center py-24 px-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-nexus-accent/5 opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-nexus-accent/5 blur-[150px] rounded-full -mt-[400px]" />
        
        <div className="relative z-10">
          <h3 className="text-5xl md:text-8xl font-black mb-10 text-text-main tracking-tighter leading-[0.85] uppercase">
            Votre SEO mérite <br /><span className="text-nexus-accent">l'excellence.</span>
          </h3>
          <p className="text-text-muted mb-16 max-w-3xl mx-auto font-medium text-2xl leading-relaxed opacity-80">
            Ne laissez pas vos concurrents prendre l'avantage. Nos experts NEXUS transforment cet audit en résultats concrets et mesurables.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button className="btn-primary px-16 py-6 text-base uppercase tracking-[0.3em] shadow-2xl shadow-nexus-accent/30">
              Contacter un Expert
            </button>
            <button className="px-16 py-6 bg-bg-surface text-text-main font-black rounded-2xl text-base border border-border-main hover:bg-nexus-accent hover:text-white transition-all shadow-xl uppercase tracking-[0.3em]">
              Télécharger le PDF
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AuditResults;
