import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Loader2, 
  ArrowRight, 
  Target, 
  Sparkles, 
  BrainCircuit,
  TrendingUp,
  ShieldCheck,
  MessageSquare,
  Zap,
  Globe,
  CheckCircle2
} from 'lucide-react';
import ToolInfo from '../components/ToolInfo';
import { analyzeBrandVisibility, GeoAnalysisResult } from '../services/geoService';

const BrandRadar = () => {
  const [brand, setBrand] = React.useState('');
  const [industry, setIndustry] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [result, setResult] = React.useState<GeoAnalysisResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !industry) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeBrandVisibility(brand, industry, 'default-project');
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse de la marque. Vérifiez votre connexion ou réessayez plus tard.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-left mb-16">
        <ToolInfo 
          title="Brand Radar (GEO Engine)"
          description="Brand Radar analyse comment votre marque est perçue et citée par les modèles d'intelligence artificielle (ChatGPT, Claude, Gemini). Il mesure votre 'Part de Voix Générative' dans les réponses générées par l'IA."
          benefit="À l'ère du GEO (Generative Engine Optimization), être cité par les LLMs est le nouveau SEO. Brand Radar vous aide à optimiser votre contenu pour que l'IA vous recommande comme une autorité."
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Sparkles size={12} />
          <span>Generative Engine Optimization</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          VOTRE MARQUE <br />
          <span className="text-nexus-accent">DANS L'IA.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl font-bold leading-relaxed mb-12">
          Découvrez comment les modèles de langage perçoivent votre entreprise et optimisez votre visibilité générative pour dominer les réponses de l'IA.
        </p>
      </div>

      <div className="premium-card p-10 md:p-16 mb-16 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-accent/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />
        
        <form onSubmit={handleAnalyze} className="relative z-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-4">Nom de la Marque</label>
              <div className="relative">
                <Target className="absolute left-6 top-1/2 -translate-y-1/2 text-nexus-accent" size={20} />
                <input
                  type="text"
                  required
                  placeholder="ex: NEXUS SEO"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="input-premium pl-16 py-6"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-4">Secteur / Industrie</label>
              <div className="relative">
                <TrendingUp className="absolute left-6 top-1/2 -translate-y-1/2 text-nexus-accent" size={20} />
                <input
                  type="text"
                  required
                  placeholder="ex: Logiciel SEO SaaS"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="input-premium pl-16 py-6"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isAnalyzing}
            className="btn-primary w-full py-8 text-xs uppercase tracking-[0.2em] shadow-xl shadow-nexus-accent/20"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span>ANALYSE GEO EN COURS...</span>
              </>
            ) : (
              <>
                <span>LANCER LE BRAND RADAR</span>
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>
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

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Visibility Score Card */}
              <div className="lg:col-span-1 premium-card p-12 relative overflow-hidden group hover:border-nexus-accent transition-all duration-500">
                <div className="absolute top-0 right-0 w-48 h-48 bg-nexus-accent/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                
                <h3 className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-12 relative z-10">Part de Voix Générative</h3>
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className="text-9xl font-black tracking-tighter text-text-main mb-2">{result.visibilityScore}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-nexus-accent">Score de Visibilité</div>
                </div>

                <div className="mt-16 relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-text-muted">Sentiment IA</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      result.sentiment === 'positive' ? 'text-nexus-success' : 
                      result.sentiment === 'negative' ? 'text-nexus-danger' : 'text-nexus-accent'
                    }`}>
                      {result.sentiment}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-bg-main rounded-full overflow-hidden border border-border-main p-0.5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${result.visibilityScore}%` }}
                      transition={{ duration: 1.5 }}
                      className="h-full bg-nexus-accent rounded-full shadow-[0_0_15px_rgba(208,2,27,0.3)]"
                    />
                  </div>
                </div>
              </div>

              {/* Mentions & Context */}
              <div className="lg:col-span-2 space-y-8">
                <div className="premium-card p-10 md:p-12">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                      <MessageSquare size={20} />
                    </div>
                    <h3 className="text-2xl font-black text-text-main uppercase tracking-tight">Analyse des Mentions</h3>
                  </div>
                  
                  <div className="space-y-6">
                    {result.mentions.map((mention, i) => (
                      <div key={i} className="p-8 bg-bg-main rounded-3xl border border-border-main hover:border-nexus-accent transition-all group shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-[10px] font-black uppercase tracking-widest text-nexus-accent">{mention.source}</span>
                          <span className={`text-[10px] font-black uppercase tracking-widest ${
                            mention.sentiment === 'positive' ? 'text-nexus-success' : 'text-nexus-danger'
                          }`}>{mention.sentiment}</span>
                        </div>
                        <p className="text-sm text-text-muted font-bold leading-relaxed italic group-hover:text-text-main transition-colors">
                          "{mention.context}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendation Card */}
                <div className="premium-card p-10 md:p-12 bg-nexus-accent/5 border-nexus-accent/20">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-nexus-accent flex items-center justify-center text-white shadow-xl shadow-nexus-accent/20">
                      <BrainCircuit size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-text-main uppercase tracking-tight">Conseil Stratégique GEO</h3>
                      <p className="text-[10px] font-black text-nexus-accent uppercase tracking-widest">Optimisation de la Part de Voix</p>
                    </div>
                  </div>
                  <p className="text-xl text-text-main font-bold leading-relaxed">
                    {result.recommendation}
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="premium-card p-10 flex items-center gap-6 group hover:border-nexus-accent transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-success group-hover:bg-nexus-success group-hover:text-white transition-all duration-500 shadow-sm">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <div className="text-text-main font-black uppercase tracking-widest text-[10px] mb-1">Analyse Sécurisée</div>
                  <div className="text-text-muted text-[10px] font-black uppercase tracking-widest opacity-60">Données chiffrées</div>
                </div>
              </div>
              <div className="premium-card p-10 flex items-center gap-6 group hover:border-nexus-accent transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-accent group-hover:bg-nexus-accent group-hover:text-white transition-all duration-500 shadow-sm">
                  <Zap size={32} />
                </div>
                <div>
                  <div className="text-text-main font-black uppercase tracking-widest text-[10px] mb-1">Temps Réel</div>
                  <div className="text-text-muted text-[10px] font-black uppercase tracking-widest opacity-60">Mise à jour instantanée</div>
                </div>
              </div>
              <div className="premium-card p-10 flex items-center gap-6 group hover:border-nexus-accent transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-nexus-accent group-hover:bg-nexus-accent group-hover:text-white transition-all duration-500 shadow-sm">
                  <Sparkles size={32} />
                </div>
                <div>
                  <div className="text-text-main font-black uppercase tracking-widest text-[10px] mb-1">IA Native</div>
                  <div className="text-text-muted text-[10px] font-black uppercase tracking-widest opacity-60">Moteur Gemini 1.5 Pro</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BrandRadar;
