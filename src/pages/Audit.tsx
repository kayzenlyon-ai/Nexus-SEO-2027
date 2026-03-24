import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Shield, Zap, ArrowRight, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import { performSEOAudit, SEOAuditResult } from '../services/seoService';
import AuditResults from '../components/AuditResults';

const Audit = () => {
  const [url, setUrl] = React.useState('');
  const [auditType, setAuditType] = React.useState<'classic' | 'dynamic'>('classic');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [result, setResult] = React.useState<SEOAuditResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsAnalyzing(true);
    setError(null);
    setStep(0);
    
    const stepsInterval = setInterval(() => {
      setStep(prev => (prev < 4 ? prev + 1 : prev));
    }, 2000);

    try {
      const auditResult = await performSEOAudit(url, auditType);
      setResult(auditResult);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse. Veuillez vérifier l'URL et réessayer.");
    } finally {
      clearInterval(stepsInterval);
      setIsAnalyzing(false);
    }
  };

  const resetAudit = () => {
    setResult(null);
    setUrl('');
    setStep(0);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <AnimatePresence mode="wait">
        {result ? (
          <AuditResults key="results" result={result} onReset={resetAudit} auditType={auditType} />
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm"
              >
                <Sparkles size={12} />
                <span>Audit SEO & GEO Gratuit</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
                Analysez votre <br className="hidden md:block" />
                <span className="text-nexus-accent">visibilité digitale.</span>
              </h1>
              <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
                Entrez l'URL de votre site pour recevoir un audit complet SEO & GEO en moins de 2 minutes avec l'intelligence Nexus.
              </p>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="premium-card p-8 md:p-16 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-accent/5 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
              
              {isAnalyzing ? (
                <div className="py-12 text-center relative z-10">
                  <div className="relative w-24 h-24 mx-auto mb-12">
                    <div className="absolute inset-0 bg-nexus-accent/20 blur-2xl rounded-full animate-pulse" />
                    <Loader2 className="w-full h-full text-nexus-accent animate-spin relative z-10" />
                  </div>
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-black text-text-main tracking-tighter mb-6 uppercase"
                  >
                    {[
                      "Analyse de la structure HTML...",
                      "Vérification des Core Web Vitals...",
                      "Scan des backlinks IA...",
                      "Analyse de la concurrence générative...",
                      "Génération du rapport NEXUS..."
                    ][step]}
                  </motion.p>
                  <p className="text-[10px] text-text-muted font-black uppercase tracking-[0.3em] mb-12">Veuillez patienter, l'IA travaille pour vous</p>
                  <div className="w-full bg-bg-main h-4 rounded-full overflow-hidden border border-border-main p-1 shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${((step + 1) / 5) * 100}%` }}
                      className="h-full bg-nexus-accent rounded-full shadow-[0_0_20px_rgba(255,99,33,0.4)]"
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAudit} className="space-y-12 relative z-10">
                  <div className="flex flex-col items-center gap-8">
                    <div className="flex p-2 bg-bg-main rounded-[2rem] border border-border-main shadow-inner">
                      <button
                        type="button"
                        onClick={() => setAuditType('classic')}
                        className={`px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                          auditType === 'classic' 
                            ? 'bg-nexus-accent text-white shadow-xl shadow-nexus-accent/20' 
                            : 'text-text-muted hover:text-text-main'
                        }`}
                      >
                        Analyse Classique
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuditType('dynamic')}
                        className={`px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3 ${
                          auditType === 'dynamic' 
                            ? 'bg-nexus-accent text-white shadow-xl shadow-nexus-accent/20' 
                            : 'text-text-muted hover:text-text-main'
                        }`}
                      >
                        <Sparkles size={14} />
                        Analyse GEO
                      </button>
                    </div>
                    
                    <p className="text-[10px] font-black text-text-muted text-center max-w-md leading-relaxed uppercase tracking-widest">
                      {auditType === 'classic' 
                        ? "Focus sur le SEO technique on-page : balises meta, structure Hn, images et liens."
                        : "Analyse avancée incluant le GEO (Generative Engine Optimization). Évalue comment les IA perçoivent votre site."
                      }
                    </p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">URL de votre site</label>
                    <div className="relative group/input">
                      <div className="absolute inset-y-0 left-0 pl-8 flex items-center pointer-events-none">
                        <Globe className="text-nexus-accent/40 w-7 h-7 group-focus-within/input:text-nexus-accent transition-colors" />
                      </div>
                      <input
                        type="url"
                        required
                        placeholder="https://votre-site.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="input-premium pl-20 text-2xl"
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 rounded-2xl bg-nexus-danger/10 border border-nexus-danger/20 text-nexus-danger font-black text-center text-xs uppercase tracking-widest flex items-center justify-center gap-4"
                    >
                      <Shield size={18} />
                      {error}
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-5 p-6 rounded-[2rem] bg-bg-main border border-border-main shadow-sm group/item hover:border-nexus-accent transition-all">
                      <div className="w-12 h-12 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent group-hover/item:scale-110 transition-transform">
                        <Shield size={24} />
                      </div>
                      <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] group-hover/item:text-text-main transition-colors">Données Sécurisées</span>
                    </div>
                    <div className="flex items-center gap-5 p-6 rounded-[2rem] bg-bg-main border border-border-main shadow-sm group/item hover:border-nexus-accent transition-all">
                      <div className="w-12 h-12 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent group-hover/item:scale-110 transition-transform">
                        <CheckCircle2 size={24} />
                      </div>
                      <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] group-hover/item:text-text-main transition-colors">Rapport IA Complet</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full py-8 text-xl group uppercase tracking-[0.2em] flex items-center justify-center gap-5"
                  >
                    Lancer l'Audit Stratégique
                    <ArrowRight size={28} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </motion.div>

            <p className="mt-16 text-center text-text-muted text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
              En lançant l'audit, vous acceptez nos conditions d'utilisation. <br />
              Aucune donnée n'est partagée avec des tiers.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Audit;
