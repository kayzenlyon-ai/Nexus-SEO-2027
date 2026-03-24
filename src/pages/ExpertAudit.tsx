import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Target, 
  ArrowRight, 
  Loader2, 
  TrendingUp, 
  Globe,
  Database,
  Sparkles,
  FileText,
  Search,
  Cpu,
  MousePointer2
} from 'lucide-react';
import Markdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";
import ToolInfo from '../components/ToolInfo';

const ExpertAudit = () => {
  const [url, setUrl] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [report, setReport] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsAnalyzing(true);
    setError(null);
    setReport(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Réalise un audit SXO (Search Experience Optimization) et GEO (Generative Engine Optimization) stratégique complet pour l'URL suivante : ${url}. 
        L'audit doit couvrir :
        1. Performance & Core Web Vitals (LCP, FID, CLS) avec scores cibles vs actuels.
        2. Expérience Utilisateur (UX) & Intention de Recherche (Analyse du parcours, friction, conversion).
        3. Visibilité IA & GEO (Comment les LLMs comme ChatGPT/Perplexity citent et perçoivent ce site).
        4. Architecture & Santé Technique (404, 301, profondeur) avec un Index de Santé sur 100.
        5. Analyse Sémantique & Gap Analysis (Tableau : Mot-Clé | Volume | KD% | Position | Potentiel).
        6. Backlinks & Autorité (DR/DA, ratio qualité ancres).
        
        Termine par une conclusion stratégique globale axée sur la domination de l'expérience de recherche moderne.`,
        config: {
          systemInstruction: "Tu es un Expert Senior en Stratégie SXO & Data-SEO. Ton objectif est de fournir un audit ultra-performant, quantifié et structuré. Utilise impérativement des tableaux Markdown pour chaque section. Sois précis, utilise des chiffres et des indicateurs de performance clairs. Chaque tableau doit être suivi d'une 'Action Prioritaire' basée sur le ROI.",
        }
      });

      const response = await model;
      setReport(response.text || "Erreur lors de la génération du rapport.");
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse. Veuillez vérifier votre clé API ou l'URL.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-left mb-16">
        <ToolInfo 
          title="Audit SXO Expert"
          description="Le Diagnostic SXO Expert combine le SEO technique, l'UX et la visibilité IA (GEO). Il utilise l'intelligence artificielle pour simuler le comportement des moteurs de recherche génératifs et identifier les points de friction qui freinent votre croissance."
          benefit="Un audit SXO complet vous permet de dominer non seulement les résultats de recherche classiques, mais aussi d'être cité prioritairement par les IA comme ChatGPT, Claude ou Perplexity."
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Sparkles size={12} />
          <span>Audit Stratégique Premium</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          DIAGNOSTIC <span className="text-nexus-accent">SXO</span> <br />
          EXPERT.
        </h1>
        <p className="text-xl text-text-muted max-w-2xl font-bold leading-relaxed mb-12">
          Obtenez une analyse profonde de votre site web, incluant la visibilité GEO, l'expérience utilisateur et l'intention de recherche.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card p-10 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-accent/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />
            
            <div className="flex items-center gap-6 mb-12 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent shadow-xl shadow-nexus-accent/5">
                <Globe size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-text-main uppercase tracking-tight">Analyse de Domaine</h2>
                <p className="text-[10px] text-text-muted font-black uppercase tracking-widest opacity-60">Audit complet du site</p>
              </div>
            </div>

            <form onSubmit={handleAudit} className="space-y-10 relative z-10">
              <div className="space-y-4">
                <label className="block text-[10px] text-text-muted uppercase font-black mb-2 tracking-[0.2em] ml-1">URL du Site Web</label>
                <div className="relative group">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-nexus-accent/40 group-focus-within:text-nexus-accent transition-colors w-6 h-6" />
                  <input
                    type="url"
                    required
                    placeholder="https://votre-site.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="input-premium pl-16 py-6 text-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="p-8 rounded-3xl bg-bg-main border border-border-main hover:border-nexus-accent/20 transition-all group flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-bg-surface border border-border-main flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-text-main text-sm uppercase tracking-tight mb-1">Analyse GEO</h4>
                    <p className="text-[10px] text-text-muted font-bold leading-relaxed uppercase tracking-widest opacity-60">Évaluation de la citation par les LLMs.</p>
                  </div>
                </div>
                <div className="p-8 rounded-3xl bg-bg-main border border-border-main hover:border-nexus-accent/20 transition-all group flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-bg-surface border border-border-main flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform">
                    <MousePointer2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-text-main text-sm uppercase tracking-tight mb-1">Expérience UX</h4>
                    <p className="text-[10px] text-text-muted font-bold leading-relaxed uppercase tracking-widest opacity-60">Diagnostic des Core Web Vitals.</p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className="btn-primary w-full py-8 text-xs uppercase tracking-[0.3em] disabled:opacity-50 disabled:cursor-not-allowed group shadow-2xl shadow-nexus-accent/20"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Analyse en cours...</span>
                  </>
                ) : (
                  <>
                    <span>Lancer l'Audit SXO Expert</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-8 rounded-3xl bg-nexus-danger/10 border border-nexus-danger/20 text-nexus-danger text-[10px] font-black uppercase tracking-widest text-center"
              >
                {error}
              </motion.div>
            )}
          </motion.div>

          <div className="premium-card p-8 grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center text-center gap-3">
              <ShieldCheck size={24} className="text-nexus-success" />
              <span className="text-[8px] font-black text-text-muted uppercase tracking-widest">Sécurisé</span>
            </div>
            <div className="flex flex-col items-center text-center gap-3 border-x border-border-main">
              <Zap size={24} className="text-nexus-warning" />
              <span className="text-[8px] font-black text-text-muted uppercase tracking-widest">60s Rapport</span>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <Target size={24} className="text-nexus-accent" />
              <span className="text-[8px] font-black text-text-muted uppercase tracking-widest">Précision</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="premium-card p-20 flex flex-col items-center justify-center text-center space-y-12 min-h-[600px] bg-bg-surface/50"
              >
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 rounded-full border-8 border-border-main/20 border-t-nexus-accent animate-spin" />
                  <div className="absolute inset-6 rounded-full border-4 border-border-main/20 border-b-text-main animate-spin-slow" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="text-nexus-accent animate-pulse" size={56} />
                  </div>
                </div>
                <div>
                  <h3 className="text-4xl font-black mb-6 text-text-main uppercase tracking-tighter">Audit Stratégique en cours...</h3>
                  <div className="space-y-4">
                    <p className="text-text-muted font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Extraction des Core Web Vitals...</p>
                    <p className="text-text-muted font-black uppercase tracking-[0.4em] text-[10px] animate-pulse delay-75">Analyse de la structure technique...</p>
                    <p className="text-text-muted font-black uppercase tracking-[0.4em] text-[10px] animate-pulse delay-150">Calcul du Gap Sémantique...</p>
                  </div>
                </div>
              </motion.div>
            ) : report ? (
              <motion.div
                key="report"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="premium-card p-12 md:p-16 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
                    <FileText size={400} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-8 mb-16">
                      <div className="w-20 h-20 rounded-3xl bg-nexus-accent text-white flex items-center justify-center shadow-2xl shadow-nexus-accent/30">
                        <TrendingUp size={40} />
                      </div>
                      <div>
                        <h2 className="text-4xl font-black uppercase tracking-tight text-text-main">Rapport Stratégique</h2>
                        <p className="text-[10px] font-black text-text-muted uppercase tracking-widest opacity-60">Généré par Nexus Intelligence</p>
                      </div>
                    </div>
                    <div className="prose prose-nexus max-w-none markdown-body font-bold leading-relaxed text-text-main/90">
                      <Markdown>{report}</Markdown>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="premium-card p-12 space-y-8 group hover:border-nexus-accent transition-all duration-500">
                    <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform duration-500">
                      <Target size={32} />
                    </div>
                    <h4 className="text-3xl font-black text-text-main uppercase tracking-tight">Focus ROI</h4>
                    <p className="text-sm text-text-muted font-bold leading-relaxed uppercase tracking-widest opacity-60">
                      Chaque recommandation est priorisée selon son impact direct sur votre chiffre d'affaires.
                    </p>
                  </div>
                  <div className="premium-card p-12 space-y-8 group hover:border-nexus-accent transition-all duration-500">
                    <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform duration-500">
                      <Database size={32} />
                    </div>
                    <h4 className="text-3xl font-black text-text-main uppercase tracking-tight">Data-Driven</h4>
                    <p className="text-sm text-text-muted font-bold leading-relaxed uppercase tracking-widest opacity-60">
                      Les scores sont basés sur des benchmarks réels et des analyses comparatives de votre secteur.
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="premium-card p-24 flex flex-col items-center justify-center text-center space-y-12 min-h-[600px] bg-bg-surface/50 relative overflow-hidden group">
                <div className="absolute inset-0 bg-nexus-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <ShieldCheck size={160} className="text-text-main opacity-10 group-hover:opacity-20 transition-opacity duration-1000" />
                <p className="text-4xl font-black uppercase tracking-tighter text-text-main max-w-md mx-auto leading-tight relative z-10">Entrez une URL pour générer votre audit senior.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ExpertAudit;
