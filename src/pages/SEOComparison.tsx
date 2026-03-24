import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Search, 
  Loader2, 
  Scale, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Zap, 
  BarChart3, 
  Link as LinkIcon, 
  Server, 
  Clock,
  Info,
  Sparkles
} from 'lucide-react';
import { compareUrls, SEOComparisonResult } from '../services/seoService';
import ToolInfo from '../components/ToolInfo';

const SEOComparison = () => {
  const [url1, setUrl1] = React.useState('');
  const [url2, setUrl2] = React.useState('');
  const [enrichWithAI, setEnrichWithAI] = React.useState(true);
  const [isComparing, setIsComparing] = React.useState(false);
  const [result, setResult] = React.useState<SEOComparisonResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url1 || !url2) {
      setError("Veuillez entrer deux URLs à comparer.");
      return;
    }

    setIsComparing(true);
    setError(null);
    setResult(null);

    try {
      const data = await compareUrls(url1, url2, enrichWithAI);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de la comparaison.");
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div className="bg-white min-h-screen py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <ToolInfo 
            title="le Comparateur SEO"
            description="Le Comparateur SEO effectue une analyse en face-à-face entre deux URLs. Il compare les balises meta, la structure Hn, la densité de mots-clés et les performances techniques pour déterminer laquelle est la mieux optimisée."
            benefit="C'est l'outil parfait pour espionner vos concurrents directs. En comparant votre page à celle qui occupe la première position, vous découvrez exactement ce qui vous manque pour la dépasser."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-line-blueprint/5 border border-line-blueprint/10 text-[10px] font-bold text-text-muted mb-6 uppercase tracking-widest"
          >
            <Scale size={14} className="text-primary-orange" />
            <span>COMPARAISON SEO</span>
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-text-dark mb-6 uppercase leading-[0.85]">
            COMPAREZ <span className="text-primary-orange">VOTRE SEO.</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
            Analysez les différences techniques et sémantiques entre deux pages pour identifier vos opportunités.
          </p>
        </div>

        <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8 md:p-12 mb-20">
          <form onSubmit={handleCompare} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted ml-2">URL 1 (La vôtre)</label>
                <div className="relative">
                  <input
                    type="url"
                    required
                    placeholder="https://votre-site.com/page"
                    value={url1}
                    onChange={(e) => setUrl1(e.target.value)}
                    className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-5 px-8 text-lg font-medium focus:outline-none focus:border-primary-orange transition-all"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted ml-2">URL 2 (Concurrent)</label>
                <div className="relative">
                  <input
                    type="url"
                    required
                    placeholder="https://concurrent.com/page"
                    value={url2}
                    onChange={(e) => setUrl2(e.target.value)}
                    className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-5 px-8 text-lg font-medium focus:outline-none focus:border-primary-orange transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-8 border-t border-line-blueprint/10">
              <label className="flex items-center gap-4 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={enrichWithAI}
                    onChange={(e) => setEnrichWithAI(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-8 bg-line-blueprint/10 rounded-full peer peer-checked:bg-primary-orange transition-all border border-line-blueprint/20" />
                  <div className="absolute left-1.5 top-1.5 w-5 h-5 bg-white rounded-full transition-all peer-checked:translate-x-6 shadow-sm" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-text-dark transition-colors flex items-center gap-2">
                  <Sparkles size={16} className="text-primary-orange" />
                  Enrichir avec l'IA
                </span>
              </label>

              <button
                type="submit"
                disabled={isComparing}
                className="btn-primary px-12 py-6 text-xl group disabled:opacity-50 w-full sm:w-auto justify-center uppercase tracking-widest"
              >
                {isComparing ? <Loader2 className="animate-spin" /> : <Scale size={24} />}
                Comparer les pages
                <ArrowRight size={24} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            {error && <p className="text-red-500 text-[10px] font-bold text-center uppercase tracking-widest">{error}</p>}
          </form>
        </div>

        <AnimatePresence mode="wait">
          {isComparing ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl min-h-[500px]"
            >
              <div className="w-24 h-24 rounded-full border-8 border-line-blueprint/10 border-t-primary-orange animate-spin mb-10" />
              <h3 className="text-3xl font-display font-bold mb-4 text-text-dark uppercase tracking-tighter">Analyse comparative en cours...</h3>
              <p className="text-text-muted font-medium text-center max-w-sm uppercase tracking-widest text-xs">
                Nous extrayons les données des deux pages et calculons l'indice de similarité.
              </p>
            </motion.div>
          ) : result ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Similarity Score */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-text-dark border border-line-blueprint/10 rounded-3xl p-10 flex flex-col items-center justify-center text-center text-white">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-6">Indice de Similarité</div>
                  <div className={`text-8xl font-display font-bold mb-4 tracking-tighter ${result.similarityIndex > 80 ? 'text-red-500' : 'text-primary-orange'}`}>
                    {result.similarityIndex}%
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                    Risque Duplicate Content: <span className={result.duplicateContentRisk === 'High' ? 'text-red-500' : 'text-primary-orange'}>{result.duplicateContentRisk}</span>
                  </div>
                </div>
                
                <div className="lg:col-span-2 bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-8">
                    <Sparkles className="text-primary-orange" size={32} />
                    <h3 className="text-3xl font-display font-bold text-text-dark uppercase tracking-tighter">Insights Stratégiques IA</h3>
                  </div>
                  <p className="text-xl text-text-muted font-medium leading-relaxed italic">
                    "{result.comparison.aiInsights}"
                  </p>
                </div>
              </div>

              {/* Side by Side Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {result.pages.map((page, idx) => (
                  <div key={idx} className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-10">
                    <div className="pb-8 border-b border-line-blueprint/10">
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-orange mb-3">URL {idx + 1}</div>
                      <h4 className="text-2xl font-display font-bold text-text-dark mb-2 uppercase tracking-tighter">{page.title}</h4>
                      <p className="text-sm font-medium text-text-muted truncate flex items-center gap-2">
                        {page.url} <ExternalLink size={14} />
                      </p>
                    </div>

                    <div className="space-y-8">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-3">Meta Description</div>
                        <p className="text-base text-text-muted font-medium leading-relaxed">{page.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-2xl border border-line-blueprint/10">
                          <div className="flex items-center gap-2 text-text-muted mb-2">
                            <LinkIcon size={16} className="text-primary-orange" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Liens Internes</span>
                          </div>
                          <div className="text-2xl font-bold text-text-dark">{page.internalLinks}</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-line-blueprint/10">
                          <div className="flex items-center gap-2 text-text-muted mb-2">
                            <ExternalLink size={16} className="text-primary-orange" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Liens Externes</span>
                          </div>
                          <div className="text-2xl font-bold text-text-dark">{page.externalLinks}</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-line-blueprint/10">
                          <div className="flex items-center gap-2 text-text-muted mb-2">
                            <Clock size={16} className="text-primary-orange" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Chargement</span>
                          </div>
                          <div className="text-2xl font-bold text-text-dark">{page.loadTime}</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-line-blueprint/10">
                          <div className="flex items-center gap-2 text-text-muted mb-2">
                            <Server size={16} className="text-primary-orange" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Serveur</span>
                          </div>
                          <div className="text-2xl font-bold text-text-dark truncate">{page.server}</div>
                        </div>
                      </div>

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-6">Mots-clés Principaux</div>
                        <div className="space-y-4">
                          {page.topKeywords.map((kw, kIdx) => (
                            <div key={kIdx} className="flex items-center justify-between text-base font-medium">
                              <span className="text-text-dark uppercase tracking-tighter">{kw.word}</span>
                              <div className="flex items-center gap-6">
                                <span className="text-text-muted text-sm">{kw.count} fois</span>
                                <span className="text-primary-orange font-bold">{kw.density}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comparison Details */}
              <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-12">
                <h3 className="text-3xl font-display font-bold text-text-dark mb-12 flex items-center gap-4 uppercase tracking-tighter">
                  <BarChart3 className="text-primary-orange" size={32} />
                  Analyse Différentielle
                </h3>
                
                <div className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted pt-1">Différence Title</div>
                    <div className="md:col-span-2 text-lg text-text-muted font-medium leading-relaxed">{result.comparison.titleDiff}</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted pt-1">Différence H1</div>
                    <div className="md:col-span-2 text-lg text-text-muted font-medium leading-relaxed">{result.comparison.h1Diff}</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted pt-1">Opportunités Mots-clés</div>
                    <div className="md:col-span-2 flex flex-wrap gap-3">
                      {result.comparison.keywordGaps.map((kw, i) => (
                        <span key={i} className="px-4 py-2 rounded-xl bg-primary-orange/10 border border-primary-orange/20 text-primary-orange text-[10px] font-bold uppercase tracking-widest">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="py-32 flex flex-col items-center justify-center opacity-10">
              <Scale size={120} className="mb-8" />
              <p className="text-3xl font-display font-bold uppercase tracking-tighter">Entrez deux URLs pour commencer la comparaison.</p>
            </div>
          )}
        </AnimatePresence>

        {/* Info Section */}
        <div className="mt-40 pt-32 border-t border-line-blueprint/10 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-6">
            <div className="w-16 h-16 bg-white border border-line-blueprint/10 rounded-2xl flex items-center justify-center text-text-dark">
              <Zap size={32} className="text-primary-orange" />
            </div>
            <h4 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tighter">Détection Duplicate Content</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              Identifiez instantanément si votre contenu est trop proche de celui d'un concurrent ou d'une autre de vos pages.
            </p>
          </div>
          <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-6">
            <div className="w-16 h-16 bg-white border border-line-blueprint/10 rounded-2xl flex items-center justify-center text-text-dark">
              <Sparkles size={32} className="text-primary-orange" />
            </div>
            <h4 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tighter">Analyse de la Concurrence</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              Découvrez les mots-clés sur lesquels vos concurrents se positionnent et que vous avez peut-être manqués.
            </p>
          </div>
          <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-6">
            <div className="w-16 h-16 bg-white border border-line-blueprint/10 rounded-2xl flex items-center justify-center text-text-dark">
              <Info size={32} className="text-primary-orange" />
            </div>
            <h4 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tighter">Audit Technique Side-by-Side</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              Comparez les temps de chargement, les types de serveurs et les structures de liens en un coup d'oeil.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOComparison;
