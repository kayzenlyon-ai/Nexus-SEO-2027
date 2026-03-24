import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Shield, 
  Zap, 
  Search, 
  Globe, 
  Bot, 
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Info,
  Sparkles,
  Target,
  BrainCircuit
} from 'lucide-react';
import { testRobotsUrls, RobotsTestResult } from '../services/seoService';

const Robots = () => {
  const [urlsText, setUrlsText] = React.useState('');
  const [isChecking, setIsChecking] = React.useState(false);
  const [results, setResults] = React.useState<RobotsTestResult[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    const urls = urlsText.split('\n').map(u => u.trim()).filter(u => u.length > 0);
    
    if (urls.length === 0) {
      setError("Veuillez entrer au moins une URL.");
      return;
    }

    setIsChecking(true);
    setError(null);
    setResults(null);

    try {
      const data = await testRobotsUrls(urls);
      setResults(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors du test du robots.txt.");
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-left mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Bot size={12} />
          <span>Robots.txt Tester</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          Testez votre <br />
          <span className="text-nexus-accent">robots.txt.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl font-medium leading-relaxed">
          Bloquez les mauvais bots, autorisez les bons. Vérifiez l'indexabilité et l'accès des IA à vos contenus stratégiques.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        {/* Input Panel */}
        <div className="lg:col-span-5">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card p-8 md:p-10 sticky top-32 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-nexus-accent/5 blur-3xl rounded-full" />
            
            <form onSubmit={handleCheck} className="space-y-10 relative z-10">
              <div className="space-y-4">
                <label className="block text-[10px] text-text-muted uppercase font-black mb-2 tracking-[0.2em] ml-1 flex items-center gap-2">
                  <Globe size={14} className="text-nexus-accent" />
                  URLs à tester (une par ligne)
                </label>
                <textarea
                  required
                  rows={8}
                  placeholder="https://exemple.com&#10;https://exemple.com/blog/article-1"
                  value={urlsText}
                  onChange={(e) => setUrlsText(e.target.value)}
                  className="input-premium p-6 text-base font-mono min-h-[200px]"
                />
              </div>

              <button
                type="submit"
                disabled={isChecking}
                className="btn-primary w-full py-6 text-base flex items-center justify-center gap-4 group uppercase tracking-[0.2em]"
              >
                {isChecking ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                <span>Tester les URLs</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-nexus-danger/10 border border-nexus-danger/20 text-nexus-danger text-[10px] font-black uppercase tracking-widest text-center"
                >
                  {error}
                </motion.div>
              )}
            </form>

            <div className="mt-10 p-6 rounded-2xl bg-bg-main border border-border-main/50 flex gap-4">
              <Info size={18} className="text-nexus-accent flex-shrink-0 mt-0.5" />
              <p className="text-xs text-text-muted font-medium leading-relaxed">
                Cet outil analyse le fichier <code className="text-nexus-accent font-black">robots.txt</code> à la racine de chaque domaine pour déterminer les permissions de crawl.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {isChecking ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="premium-card p-20 flex flex-col items-center justify-center text-center space-y-12 min-h-[600px] bg-bg-surface/50"
              >
                <div className="relative">
                  <div className="w-40 h-40 rounded-full border-8 border-border-main/20 border-t-nexus-accent animate-spin" />
                  <Bot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-nexus-accent w-16 h-16" />
                </div>
                <div>
                  <h3 className="text-3xl font-black mb-4 text-text-main uppercase tracking-tighter">Analyse des robots...</h3>
                  <p className="text-text-muted font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">Vérification des permissions de crawl</p>
                </div>
              </motion.div>
            ) : results ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {results.map((res, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="premium-card p-8 md:p-10 group hover:border-nexus-accent/30 transition-all"
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-8 mb-10 pb-10 border-b border-border-main/50">
                      <div className="min-w-0 flex-grow">
                        <h3 className="text-2xl font-black truncate mb-3 text-text-main uppercase tracking-tight group-hover:text-nexus-accent transition-colors">{res.url}</h3>
                        <a 
                          href={res.robotsUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] font-black text-nexus-accent hover:underline uppercase tracking-widest"
                        >
                          Voir le robots.txt <ExternalLink size={14} />
                        </a>
                      </div>
                      <div className={`px-6 py-3 rounded-2xl flex items-center gap-3 border shadow-sm h-fit ${res.isIndexable ? 'bg-nexus-success/10 border-nexus-success/20 text-nexus-success' : 'bg-nexus-danger/10 border-nexus-danger/20 text-nexus-danger'}`}>
                        {res.isIndexable ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{res.isIndexable ? 'Indexable' : 'Bloqué'}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                      {/* Search Engines */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-text-muted mb-2">
                          <Globe size={16} className="text-nexus-accent" />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Moteurs</span>
                        </div>
                        {res.bots.filter(b => b.type === 'Search Engine').map((bot, bIdx) => (
                          <div key={bIdx} className="flex items-center justify-between p-5 rounded-2xl bg-bg-main border border-border-main/50 group/bot">
                            <span className="text-[10px] font-black text-text-main uppercase tracking-widest group-hover/bot:text-nexus-accent transition-colors">{bot.name}</span>
                            {bot.allowed ? <CheckCircle2 size={18} className="text-nexus-success" /> : <AlertCircle size={18} className="text-nexus-danger" />}
                          </div>
                        ))}
                      </div>

                      {/* AI Bots */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-text-muted mb-2">
                          <Zap size={16} className="text-nexus-accent" />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em]">IA Bots</span>
                        </div>
                        {res.bots.filter(b => b.type === 'AI Bot').map((bot, bIdx) => (
                          <div key={bIdx} className="flex items-center justify-between p-5 rounded-2xl bg-bg-main border border-border-main/50 group/bot">
                            <span className="text-[10px] font-black text-text-main uppercase tracking-widest group-hover/bot:text-nexus-accent transition-colors">{bot.name}</span>
                            {bot.allowed ? <CheckCircle2 size={18} className="text-nexus-success" /> : <AlertCircle size={18} className="text-nexus-danger" />}
                          </div>
                        ))}
                      </div>

                      {/* SEO Tools */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-text-muted mb-2">
                          <Bot size={16} className="text-nexus-accent" />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Outils SEO</span>
                        </div>
                        {res.bots.filter(b => b.type === 'SEO Tool').map((bot, bIdx) => (
                          <div key={bIdx} className="flex items-center justify-between p-5 rounded-2xl bg-bg-main border border-border-main/50 group/bot">
                            <span className="text-[10px] font-black text-text-main uppercase tracking-widest group-hover/bot:text-nexus-accent transition-colors">{bot.name}</span>
                            {bot.allowed ? <CheckCircle2 size={18} className="text-nexus-success" /> : <AlertCircle size={18} className="text-nexus-danger" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="premium-card p-20 flex flex-col items-center justify-center text-center space-y-10 min-h-[600px] opacity-10 bg-bg-surface/50">
                <FileText size={120} className="text-text-main" />
                <p className="text-3xl font-black uppercase tracking-tighter text-text-main max-w-md mx-auto leading-tight">Configurez votre test pour voir les résultats.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Educational Content */}
      <div className="mt-32 pt-32 border-t border-border-main/50 space-y-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 text-text-main uppercase leading-[0.85]">Le renouveau du <span className="text-nexus-accent italic">robots.txt.</span></h2>
          <p className="text-xl text-text-muted font-medium leading-relaxed">
            Placer un fichier robots.txt à la racine de son site permet de dire aux robots qui explorent le web s'ils sont autorisés ou non à fouiller dans vos pages. Les bots IA ont redonné une actualité brûlante à ce petit fichier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="premium-card p-10 space-y-8 group hover:border-nexus-accent transition-all">
            <div className="w-16 h-16 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform">
              <Globe size={32} />
            </div>
            <div>
              <h4 className="text-2xl font-black text-text-main uppercase tracking-tight mb-4">Moteurs de recherche</h4>
              <p className="text-base text-text-muted font-medium leading-relaxed">
                Contrôlez l'exploration par Google et Bing pour préserver votre budget de crawl et protéger vos zones sensibles.
              </p>
            </div>
          </div>
          <div className="premium-card p-10 space-y-8 group hover:border-nexus-accent transition-all">
            <div className="w-16 h-16 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform">
              <Zap size={32} />
            </div>
            <div>
              <h4 className="text-2xl font-black text-text-main uppercase tracking-tight mb-4">Robots IA</h4>
              <p className="text-base text-text-muted font-medium leading-relaxed">
                Décidez si vous autorisez ChatGPT, Gemini ou Claude à utiliser vos contenus pour entraîner leurs modèles.
              </p>
            </div>
          </div>
          <div className="premium-card p-10 space-y-8 group hover:border-nexus-accent transition-all">
            <div className="w-16 h-16 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent group-hover:scale-110 transition-transform">
              <Bot size={32} />
            </div>
            <div>
              <h4 className="text-2xl font-black text-text-main uppercase tracking-tight mb-4">Outils SEO</h4>
              <p className="text-base text-text-muted font-medium leading-relaxed">
                Gérez l'accès des robots d'Ahrefs, Moz ou Semrush qui peuvent parfois être agressifs pour vos serveurs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Robots;
