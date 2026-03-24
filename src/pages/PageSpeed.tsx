import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Zap, ArrowRight, Loader2, CheckCircle2, AlertTriangle, XCircle, FileText, Code, Copy, Check, BarChart3 } from 'lucide-react';
import { performPageSpeedAnalysis, PageSpeedResult } from '../services/seoService';
import Markdown from 'react-markdown';
import ToolInfo from '../components/ToolInfo';

const PageSpeed = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PageSpeedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await performPageSpeedAnalysis(url);
      setResult(data);
    } catch (err) {
      setError("Une erreur est survenue lors de l'analyse. Veuillez réessayer.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return <CheckCircle2 className="text-nexus-success" size={20} />;
      case 'needs-improvement': return <AlertTriangle className="text-nexus-warning" size={20} />;
      case 'poor': return <XCircle className="text-nexus-danger" size={20} />;
      default: return null;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-nexus-success';
    if (score >= 50) return 'text-nexus-warning';
    return 'text-nexus-danger';
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-left mb-16">
        <ToolInfo 
          title="PageSpeed"
          description="L'outil PageSpeed analyse la vitesse de chargement et les Core Web Vitals (LCP, FID, CLS) de votre site. Il identifie les scripts trop lourds, les images non optimisées et les problèmes de rendu qui ralentissent l'expérience utilisateur."
          benefit="Une page rapide réduit le taux de rebond et améliore directement votre positionnement sur Google, car la vitesse est un critère de classement majeur depuis la mise à jour Page Experience."
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Zap size={12} />
          <span>Performance Business Class</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          PAGESPEED <br />
          <span className="text-nexus-accent">INSIGHTS IA.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl font-bold leading-relaxed mb-12">
          Analysez vos Core Web Vitals et recevez des directives correctives immédiates propulsées par l'IA de NEXUS.
        </p>
      </div>

      <div className="premium-card p-10 md:p-16 mb-16 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-accent/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />
        
        <div className="max-w-3xl relative z-10">
          <h2 className="text-3xl font-black text-text-main mb-4 uppercase tracking-tight">Vérifiez vos performances</h2>
          <p className="text-text-muted font-bold mb-10 uppercase tracking-widest text-xs opacity-60">Entrez l'URL de votre page pour une analyse complète des Core Web Vitals.</p>
          
          <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-nexus-accent" size={20} />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://votre-site.com"
                className="input-premium pl-16 py-6"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-12 py-6 text-xs uppercase tracking-[0.2em] shadow-xl shadow-nexus-accent/20"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span>Analyser</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-8 bg-nexus-danger/10 border border-nexus-danger/20 rounded-3xl text-nexus-danger text-[10px] font-black uppercase tracking-widest mb-16 text-center"
        >
          {error}
        </motion.div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Overall Score */}
          <div className="premium-card p-16 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-nexus-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className={`text-[12rem] font-black leading-none mb-4 tracking-tighter ${getScoreColor(result.overallScore)} relative z-10`}>
              {result.overallScore}
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted relative z-10">Score de Performance Global</div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(result.metrics).map(([key, metric]) => (
              <div key={key} className="premium-card p-10 flex flex-col items-center justify-center text-center group hover:border-nexus-accent transition-all duration-500">
                <div className="mb-6 group-hover:scale-110 transition-transform duration-500">{getStatusIcon(metric.status)}</div>
                <div className="text-5xl font-black text-text-main mb-2 tracking-tighter">{metric.value}</div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">{key.toUpperCase()}</div>
              </div>
            ))}
          </div>

          {/* AI Advice */}
          <div className="premium-card p-12 md:p-16 bg-text-main text-bg-main relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-accent/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="flex items-center gap-6 mb-12 relative z-10">
              <div className="w-16 h-16 bg-nexus-accent rounded-2xl flex items-center justify-center shadow-xl shadow-nexus-accent/20">
                <Zap className="text-white" size={28} />
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter text-bg-main">Conseils Stratégiques NEXUS</h2>
            </div>
            <div className="prose prose-invert max-w-none font-bold text-bg-main/80 leading-relaxed relative z-10 text-lg">
              <Markdown>{result.aiAdvice}</Markdown>
            </div>
          </div>

          {/* Opportunities & Diagnostics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="premium-card p-10 md:p-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                  <Zap size={20} />
                </div>
                <h3 className="text-2xl font-black text-text-main uppercase tracking-tight">Opportunités</h3>
              </div>
              <div className="space-y-6">
                {result.opportunities.map((opt, i) => (
                  <div key={i} className="p-8 bg-bg-main border border-border-main rounded-3xl hover:border-nexus-accent transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-black text-text-main uppercase tracking-tight text-sm">{opt.title}</h4>
                      <span className="text-nexus-accent font-black text-xs">-{opt.savings}</span>
                    </div>
                    <p className="text-xs text-text-muted font-bold leading-relaxed">{opt.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="premium-card p-10 md:p-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                  <BarChart3 size={20} />
                </div>
                <h3 className="text-2xl font-black text-text-main uppercase tracking-tight">Diagnostics</h3>
              </div>
              <div className="space-y-6">
                {result.diagnostics.map((diag, i) => (
                  <div key={i} className="flex items-start gap-6 p-6 border-b border-border-main last:border-0 hover:bg-bg-main/50 transition-colors rounded-2xl">
                    <div className="mt-1">
                      {diag.status === 'pass' ? <CheckCircle2 className="text-nexus-success" size={20} /> : <XCircle className="text-nexus-danger" size={20} />}
                    </div>
                    <div>
                      <h4 className="font-black text-text-main text-sm uppercase tracking-tight">{diag.title}</h4>
                      <p className="text-[10px] text-text-muted font-bold mt-2 leading-relaxed">{diag.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Proposed Files */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="premium-card p-10 md:p-12">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-bg-main border border-border-main flex items-center justify-center text-text-main">
                    <FileText size={20} />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-text-main">robots.txt Proposé</h3>
                </div>
                <button
                  onClick={() => copyToClipboard(result.proposedFiles.robots, 'robots')}
                  className="p-3 hover:bg-nexus-accent hover:text-white border border-border-main rounded-xl transition-all text-text-main"
                >
                  {copied === 'robots' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>
              <pre className="bg-bg-main text-nexus-accent p-8 rounded-3xl font-mono text-xs overflow-x-auto font-bold border border-border-main shadow-inner">
                {result.proposedFiles.robots}
              </pre>
            </div>

            <div className="premium-card p-10 md:p-12">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-bg-main border border-border-main flex items-center justify-center text-text-main">
                    <Code size={20} />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-text-main">llms.txt Proposé</h3>
                </div>
                <button
                  onClick={() => copyToClipboard(result.proposedFiles.llms, 'llms')}
                  className="p-3 hover:bg-nexus-accent hover:text-white border border-border-main rounded-xl transition-all text-text-main"
                >
                  {copied === 'llms' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>
              <pre className="bg-bg-main text-text-main/80 p-8 rounded-3xl font-mono text-xs overflow-x-auto font-bold border border-border-main shadow-inner">
                {result.proposedFiles.llms}
              </pre>
            </div>
          </div>

          {/* Sales Funnel CTA */}
          <div className="text-center py-24 border-t-2 border-border-main">
            <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter text-text-main leading-none">Besoin d'une optimisation <br /><span className="text-nexus-accent">EXPERTE ?</span></h2>
            <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto font-bold leading-relaxed">
              Nos experts NEXUS peuvent implémenter ces optimisations pour vous et garantir un score de 100/100.
            </p>
            <button className="btn-primary px-16 py-8 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-nexus-accent/30">
              Contacter un Expert NEXUS
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PageSpeed;
