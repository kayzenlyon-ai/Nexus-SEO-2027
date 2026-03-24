import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, ArrowRight, Globe, Layout, Zap, Info, CheckCircle2, AlertCircle, BarChart3, HelpCircle } from 'lucide-react';
import { compareSerps, SerpComparisonResult } from '../services/seoService';
import ToolInfo from '../components/ToolInfo';

const SerpComparator = () => {
  const [queries, setQueries] = React.useState<string[]>(['', '']);
  const [engine, setEngine] = React.useState<'google' | 'bing' | 'both'>('google');
  const [isComparing, setIsComparing] = React.useState(false);
  const [result, setResult] = React.useState<SerpComparisonResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleAddQuery = () => {
    if (queries.length < 5) {
      setQueries([...queries, '']);
    }
  };

  const handleRemoveQuery = (index: number) => {
    if (queries.length > 2) {
      setQueries(queries.filter((_, i) => i !== index));
    }
  };

  const handleQueryChange = (index: number, value: string) => {
    const newQueries = [...queries];
    newQueries[index] = value;
    setQueries(newQueries);
  };

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    const activeQueries = queries.filter(q => q.trim() !== '');
    if (activeQueries.length < 2) {
      setError("Veuillez saisir au moins deux requêtes pour comparer.");
      return;
    }

    setIsComparing(true);
    setError(null);
    setResult(null);

    try {
      const data = await compareSerps(activeQueries, engine);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de la comparaison des SERP.");
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div className="bg-bg-main min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nexus-primary/10 border border-nexus-primary/20 text-[10px] font-bold text-nexus-primary mb-6 uppercase tracking-widest"
          >
            <Search size={12} />
            <span>Comparateur de SERP</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-text-main mb-6 leading-[1]">
            Analysez les <br className="hidden md:block" />
            <span className="text-nexus-primary">intentions de recherche.</span>
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto font-medium">
            Comparez les résultats de recherche sur Google et Bing pour optimiser votre stratégie de contenu.
          </p>
        </div>

        <div className="mb-24">
          <div className="bg-bg-surface border border-border-main rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-nexus-primary/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-primary/5 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
            
            <form onSubmit={handleCompare} className="space-y-10 relative z-10">
              <div className="flex flex-col items-center gap-6">
                <div className="flex p-1.5 bg-bg-main rounded-2xl border border-border-main shadow-inner">
                  <button
                    type="button"
                    onClick={() => setEngine('google')}
                    className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                      engine === 'google' 
                        ? 'bg-nexus-primary text-white shadow-lg shadow-nexus-primary/20' 
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    Google
                  </button>
                  <button
                    type="button"
                    onClick={() => setEngine('bing')}
                    className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                      engine === 'bing' 
                        ? 'bg-nexus-primary text-white shadow-lg shadow-nexus-primary/20' 
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    Bing
                  </button>
                  <button
                    type="button"
                    onClick={() => setEngine('both')}
                    className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                      engine === 'both' 
                        ? 'bg-nexus-primary text-white shadow-lg shadow-nexus-primary/20' 
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    Google vs Bing
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {queries.map((query, index) => (
                  <div key={index} className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                      <Search className="text-nexus-primary/40 w-5 h-5 group-focus-within/input:text-nexus-primary transition-colors" />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder={`Requête n° ${index + 1}`}
                      value={query}
                      onChange={(e) => handleQueryChange(index, e.target.value)}
                      className="w-full bg-bg-main border-2 border-border-main rounded-2xl py-5 pl-16 pr-12 text-lg font-bold text-text-main focus:outline-none focus:border-nexus-primary transition-all placeholder:text-text-muted/20 shadow-sm"
                    />
                    {queries.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuery(index)}
                        className="absolute inset-y-0 right-0 pr-6 flex items-center text-text-muted/30 hover:text-nexus-primary transition-colors"
                      >
                        <AlertCircle size={20} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4">
                <button
                  type="button"
                  onClick={handleAddQuery}
                  disabled={queries.length >= 5}
                  className="text-nexus-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:opacity-80 disabled:opacity-30 transition-all"
                >
                  <Layout size={16} /> Ajouter une requête (max 5)
                </button>
                <button
                  type="submit"
                  disabled={isComparing}
                  className="w-full md:w-auto px-10 py-5 bg-nexus-primary text-white rounded-2xl font-bold text-sm shadow-2xl shadow-nexus-primary/30 hover:bg-nexus-primary/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isComparing ? <Loader2 className="animate-spin" /> : 'Comparer les SERP'}
                  <ArrowRight size={20} />
                </button>
              </div>
              {error && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 font-bold text-center text-xs">
                  {error}
                </div>
              )}
            </form>
          </div>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-16"
            >
              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-bg-surface border border-border-main rounded-3xl p-8 text-center shadow-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-nexus-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-5xl font-bold text-nexus-primary mb-2 tracking-tighter relative z-10">{result.similarityScore}%</div>
                  <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest relative z-10">Score de Similarité</div>
                </div>
                <div className="bg-bg-surface border border-border-main rounded-3xl p-8 text-center shadow-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-nexus-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-5xl font-bold text-text-main mb-2 tracking-tighter relative z-10">{result.commonDomains.length}</div>
                  <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest relative z-10">Domaines Communs</div>
                </div>
                <div className="bg-bg-surface border border-border-main rounded-3xl p-8 text-center shadow-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-nexus-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-5xl font-bold text-text-main mb-2 tracking-tighter relative z-10">{result.serpData.length}</div>
                  <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest relative z-10">SERP Analysées</div>
                </div>
              </div>

              {/* AI Analysis */}
              <div className="bg-bg-surface border border-border-main rounded-[2.5rem] p-8 md:p-12 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-nexus-primary" />
                <div className="flex items-center gap-5 mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-nexus-primary flex items-center justify-center text-white shadow-xl shadow-nexus-primary/20">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-text-main tracking-tight">Analyse de l'IA Nexus</h3>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Décryptage des intentions</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-text-main font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-3">
                        <BarChart3 size={18} className="text-nexus-primary" /> Comparaison des Résultats
                      </h4>
                      <p className="text-text-muted text-base font-medium leading-relaxed">{result.analysis}</p>
                    </div>
                    <div>
                      <h4 className="text-text-main font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-3">
                        <HelpCircle size={18} className="text-nexus-primary" /> Intention de Recherche
                      </h4>
                      <p className="text-text-muted text-base font-medium leading-relaxed">{result.intentAnalysis}</p>
                    </div>
                  </div>
                  <div className="bg-bg-main p-8 rounded-3xl border border-border-main shadow-inner relative">
                    <div className="absolute -top-3 -left-3">
                      <div className="bg-nexus-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Conseil IA</div>
                    </div>
                    <h4 className="text-text-main font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-nexus-primary" /> Recommandation Stratégique
                    </h4>
                    <p className="text-text-main text-lg font-bold leading-relaxed italic">"{result.recommendation}"</p>
                  </div>
                </div>
              </div>

              {/* SERP Data Tables */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {result.serpData.map((serp, idx) => (
                  <div key={idx} className="bg-bg-surface border border-border-main rounded-[2rem] p-8 shadow-sm group hover:border-nexus-primary/30 transition-all">
                    <div className="flex justify-between items-center mb-8">
                      <h4 className="font-bold text-xl text-text-main truncate pr-4 tracking-tight">{serp.query}</h4>
                      <span className="px-3 py-1 bg-bg-main border border-border-main rounded-full text-[10px] font-bold uppercase tracking-widest text-text-muted">
                        {serp.engine}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {serp.results.map((item) => (
                        <div key={item.rank} className="flex gap-4 p-4 rounded-2xl bg-bg-main border border-border-main hover:border-nexus-primary/50 transition-all group/item shadow-sm">
                          <div className="text-nexus-primary font-bold text-xl w-6 text-center">{item.rank}</div>
                          <div className="flex-grow min-w-0">
                            <div className="font-bold text-sm text-text-main truncate group-hover/item:text-nexus-primary transition-colors">{item.title}</div>
                            <div className="text-[10px] font-bold text-text-muted truncate opacity-50">{item.url}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Educational Content */}
        <div className="mt-40 pt-24 border-t border-border-main space-y-32">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nexus-primary/10 border border-nexus-primary/20 text-[10px] font-bold text-nexus-primary mb-8 uppercase tracking-widest"
            >
              <Info size={12} />
              <span>Guide Stratégique</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 text-text-main">
              Pourquoi comparer les <span className="text-nexus-primary">SERP</span> ?
            </h2>
            <p className="text-xl text-text-muted font-medium leading-relaxed">
              La page de résultats d'un moteur de recherche est le miroir de ce que l'algorithme considère comme la meilleure réponse à une intention donnée.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Search size={24} />,
                title: "Identifier l'Intention",
                desc: "Si deux requêtes affichent des résultats identiques, l'intention est la même. Inutile de créer deux pages différentes : une seule suffira."
              },
              {
                icon: <Globe size={24} />,
                title: "Google vs Bing",
                desc: "Bing gagne du terrain grâce à l'IA. Comparer les deux moteurs permet de voir si un type de contenu spécifique performe mieux."
              },
              {
                icon: <Zap size={24} />,
                title: "Détecter les Opportunités",
                desc: "L'IA Nexus analyse les \"gaps\" : si les résultats sont faibles ou peu pertinents, c'est une opportunité en or pour vous positionner."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-bg-surface border border-border-main rounded-[2rem] p-10 space-y-6 shadow-sm hover:shadow-xl hover:shadow-nexus-primary/5 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-nexus-primary/10 flex items-center justify-center text-nexus-primary group-hover:bg-nexus-primary group-hover:text-white transition-all duration-500">
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-bold text-text-main tracking-tight">{feature.title}</h4>
                <p className="text-base text-text-muted font-medium leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-bg-surface border border-border-main rounded-[3rem] p-12 md:p-20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-primary/5 blur-[120px] rounded-full" />
            <div className="max-w-3xl mx-auto space-y-12 relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold text-center text-text-main tracking-tight">Comment Nexus vous aide ?</h3>
              <div className="space-y-10">
                <div className="flex gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-nexus-primary flex items-center justify-center text-white flex-shrink-0 shadow-2xl shadow-nexus-primary/30">
                    <Zap size={32} />
                  </div>
                  <div>
                    <h5 className="text-2xl font-bold mb-3 text-text-main tracking-tight">Analyse IA Optimisée</h5>
                    <p className="text-lg text-text-muted font-medium leading-relaxed">Notre IA ne se contente pas de lister les liens. Elle comprend le sens profond des pages et identifie les similarités invisibles.</p>
                  </div>
                </div>
                <div className="flex gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-nexus-primary flex items-center justify-center text-white flex-shrink-0 shadow-2xl shadow-nexus-primary/30">
                    <BarChart3 size={32} />
                  </div>
                  <div>
                    <h5 className="text-2xl font-bold mb-3 text-text-main tracking-tight">Metrics de Similarité</h5>
                    <p className="text-lg text-text-muted font-medium leading-relaxed">Nous quantifions le degré de ressemblance entre les SERP pour vous aider à prendre des décisions basées sur des données réelles.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SerpComparator;
