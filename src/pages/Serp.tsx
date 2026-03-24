import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, Globe, ArrowRight, Shield, Zap, Target, BarChart3, Sparkles } from 'lucide-react';
import { analyzeSerp, SerpAnalysis } from '../services/seoService';
import ToolInfo from '../components/ToolInfo';

const Serp = () => {
  const [query, setQuery] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [result, setResult] = React.useState<SerpAnalysis | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const analysis = await analyzeSerp(query);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse de la SERP.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <ToolInfo 
          title="l'Analyse SERP"
          description="L'outil d'Analyse SERP (Search Engine Results Page) décortique les 10 premiers résultats de Google pour une requête donnée. Il analyse la structure des titres, la longueur des contenus et les types de résultats (images, vidéos, snippets) privilégiés par l'algorithme."
          benefit="En comprenant exactement ce que Google valorise pour un mot-clé précis, vous pouvez adapter votre contenu pour répondre parfaitement aux attentes de l'algorithme et grimper dans les classements."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Target size={12} />
          <span>Analyseur de SERP IA</span>
        </motion.div>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          Dominez la <br />
          <span className="text-nexus-accent">SERP.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
          Découvrez ce que Google attend pour une requête donnée et surpassez vos concurrents avec l'intelligence Nexus.
        </p>
      </div>

      <div className="max-w-4xl mx-auto w-full mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card p-8 md:p-12"
        >
          <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow group">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="text-text-muted/40 group-focus-within:text-nexus-accent transition-colors w-6 h-6" />
              </div>
              <input
                type="text"
                required
                placeholder="Ex: Meilleur SEO Paris, Audit SEO gratuit..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input-premium pl-16 text-xl"
              />
            </div>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="btn-primary px-10 py-6 text-base disabled:opacity-50 group uppercase tracking-[0.2em] flex items-center justify-center gap-3"
            >
              {isAnalyzing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              Analyser
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-xl bg-nexus-danger/10 border border-nexus-danger/20 text-nexus-danger font-black text-center text-[10px] uppercase tracking-widest"
            >
              {error}
            </motion.div>
          )}
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Top Strategy Card */}
            <div className="premium-card p-8 md:p-12 bg-text-main border-0 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-accent/20 blur-[120px] rounded-full -mr-20 -mt-20 opacity-50" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter text-white">Analyse Stratégique</h2>
                  <p className="text-xl text-white/60 font-medium leading-relaxed mb-10">{result.gapAnalysis}</p>
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <h3 className="text-nexus-accent text-xl font-black mb-4 flex items-center gap-3 uppercase tracking-tight">
                      <Zap size={24} />
                      Stratégie Recommandée
                    </h3>
                    <p className="text-lg text-white/90 font-medium leading-relaxed">{result.recommendedStrategy}</p>
                  </div>
                </div>
                <div className="flex justify-center">
                   <div className="relative w-64 h-64 flex items-center justify-center">
                     <div className="absolute inset-0 border-8 border-nexus-accent/20 rounded-full animate-pulse" />
                     <div className="absolute inset-6 border-8 border-white/5 rounded-full" />
                     <div className="text-center">
                       <Target className="w-16 h-16 text-nexus-accent mx-auto mb-4" />
                       <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40">Opportunité</span>
                       <div className="text-4xl font-black text-white uppercase tracking-tighter">Élevée</div>
                     </div>
                   </div>
                </div>
              </div>
            </div>

            {/* Competitors List */}
            <div>
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                  <BarChart3 size={24} />
                </div>
                <h3 className="text-3xl font-black text-text-main uppercase tracking-tighter">Top 5 Concurrents</h3>
              </div>
              <div className="space-y-6">
                {result.competitors.map((comp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="premium-card p-8 hover:border-nexus-accent transition-all group"
                  >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center text-3xl font-black text-text-main group-hover:bg-nexus-accent group-hover:text-white transition-all duration-500 shadow-sm">
                        {comp.rank}
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-2xl font-black mb-2 text-text-main uppercase tracking-tight group-hover:text-nexus-accent transition-colors">{comp.title}</h4>
                        <p className="text-nexus-accent font-black text-[10px] mb-4 truncate uppercase tracking-widest">{comp.url}</p>
                        <p className="text-text-muted text-lg font-medium mb-6 leading-relaxed italic">"{comp.snippet}"</p>
                        <div className="flex flex-wrap gap-3">
                          {comp.strengths.map((strength, j) => (
                            <span key={j} className="px-4 py-2 rounded-xl bg-bg-main border border-border-main text-text-muted text-[10px] font-black uppercase tracking-widest group-hover:border-nexus-accent/30 transition-colors">
                              {strength}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Serp;
