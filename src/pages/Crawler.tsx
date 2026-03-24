import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Search, 
  Loader2, 
  ArrowRight, 
  Settings2, 
  Shield, 
  AlertCircle, 
  CheckCircle2, 
  BarChart3, 
  Layout, 
  ExternalLink, 
  RefreshCw, 
  FileText, 
  Mail,
  Zap,
  ChevronRight,
  Info,
  Sparkles,
  Target,
  BrainCircuit
} from 'lucide-react';
import { crawlWebsite, CrawlResult } from '../services/seoService';
import ToolInfo from '../components/ToolInfo';

const Crawler = () => {
  const [url, setUrl] = React.useState('');
  const [isCrawling, setIsCrawling] = React.useState(false);
  const [result, setResult] = React.useState<CrawlResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  // Options
  const [options, setOptions] = React.useState({
    external: false,
    redirects: true,
    nofollow: false,
    files: false,
    queryString: true,
    ignoreRobots: false,
  });
  const [userAgent, setUserAgent] = React.useState('NexusBot (mobile)');
  const [depth, setDepth] = React.useState(6);
  const [limit, setLimit] = React.useState(50);

  const handleCrawl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsCrawling(true);
    setError(null);
    setResult(null);

    try {
      const data = await crawlWebsite({
        url,
        depth,
        limit,
        options,
        userAgent
      });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors du crawl du site.");
    } finally {
      setIsCrawling(false);
    }
  };

  const toggleOption = (key: keyof typeof options) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-left mb-16">
        <ToolInfo 
          title="Crawler Structurel"
          description="Le Crawler NEXUS simule le passage des robots de Google et des IA sur votre site pour détecter les liens cassés, les problèmes de structure et les goulots d'étranglement du budget de crawl."
          benefit="Une structure de site saine facilite l'indexation de vos pages par les moteurs de recherche et garantit que vos contenus les plus importants sont découverts et valorisés."
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Globe size={12} />
          <span>Exploration Structurelle Profonde</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          EXPLOREZ VOTRE SITE <br />
          COMME <span className="text-nexus-accent">GOOGLE.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl font-bold leading-relaxed mb-12">
          Le Crawler NEXUS simule le passage des robots de Google et des IA sur votre site pour détecter les liens cassés et les problèmes de structure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Configuration Panel */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card p-10 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-accent/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />
            
            <form onSubmit={handleCrawl} className="space-y-10 relative z-10">
              <div className="space-y-4">
                <label className="block text-[10px] text-text-muted uppercase font-black mb-2 tracking-[0.2em] ml-1">URL Racine du Domaine</label>
                <div className="relative group">
                  <Globe className="absolute left-6 top-1/2 -translate-y-1/2 text-nexus-accent/40 group-focus-within:text-nexus-accent transition-colors w-6 h-6" />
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(options).map(([key, value]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleOption(key as keyof typeof options)}
                    className={`flex items-center gap-4 p-6 rounded-2xl border transition-all text-left shadow-sm ${value ? 'bg-nexus-accent/10 border-nexus-accent/30 text-text-main' : 'bg-bg-main border-border-main text-text-muted hover:border-nexus-accent/40'}`}
                  >
                    <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${value ? 'bg-nexus-accent border-nexus-accent' : 'border-border-main bg-bg-surface'}`}>
                      {value && <CheckCircle2 size={14} className="text-white" />}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {key === 'external' ? 'Pages externes' : 
                       key === 'redirects' ? 'Redirections' :
                       key === 'nofollow' ? 'Nofollow' :
                       key === 'files' ? 'Fichiers' :
                       key === 'queryString' ? 'Query strings' :
                       'Robots.txt'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-8 pt-8 border-t border-border-main/50">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-[10px] text-text-muted uppercase font-black tracking-[0.2em] ml-1">Profondeur</label>
                    <select 
                      value={depth} 
                      onChange={(e) => setDepth(parseInt(e.target.value))}
                      className="w-full bg-bg-main border border-border-main rounded-2xl py-5 px-6 text-[10px] font-black text-text-main focus:outline-none focus:border-nexus-accent uppercase tracking-widest shadow-sm appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 10].map(d => <option key={d} value={d} className="bg-bg-surface">{d} niveaux</option>)}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-[10px] text-text-muted uppercase font-black tracking-[0.2em] ml-1">Limite Pages</label>
                    <select 
                      value={limit} 
                      onChange={(e) => setLimit(parseInt(e.target.value))}
                      className="w-full bg-bg-main border border-border-main rounded-2xl py-5 px-6 text-[10px] font-black text-text-main focus:outline-none focus:border-nexus-accent uppercase tracking-widest shadow-sm appearance-none"
                    >
                      {[10, 50, 100, 500, 1000].map(l => <option key={l} value={l} className="bg-bg-surface">{l} pages</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isCrawling}
                className="btn-primary w-full py-8 text-xs flex items-center justify-center gap-4 group uppercase tracking-[0.3em] shadow-2xl shadow-nexus-accent/20"
              >
                {isCrawling ? <Loader2 className="animate-spin" size={20} /> : <RefreshCw size={20} />}
                <span>Lancer l'Exploration</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          <div className="premium-card p-10 group hover:border-nexus-accent transition-all duration-500">
            <div className="flex gap-8">
              <div className="w-16 h-16 rounded-2xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent flex-shrink-0 shadow-xl shadow-nexus-accent/5 group-hover:scale-110 transition-transform duration-500">
                <Zap size={32} />
              </div>
              <div>
                <h4 className="text-2xl font-black mb-2 uppercase tracking-tight text-text-main">Puissance NEXUS</h4>
                <p className="text-sm text-text-muted font-bold leading-relaxed uppercase tracking-widest opacity-60">
                  Détectez instantanément les erreurs 404 et les boucles de redirection.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {isCrawling ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="premium-card p-20 flex flex-col items-center justify-center text-center space-y-12 min-h-[600px] bg-bg-surface/50"
              >
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 rounded-full border-8 border-border-main/20 border-t-nexus-accent animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Globe className="text-nexus-accent w-20 h-20 animate-pulse" />
                  </div>
                </div>
                <div>
                  <h3 className="text-4xl font-black mb-6 text-text-main uppercase tracking-tighter">Exploration en cours...</h3>
                  <p className="text-text-muted font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Analyse de la structure de {url}</p>
                </div>
                <div className="w-full max-w-xs bg-bg-main h-4 rounded-full overflow-hidden border border-border-main p-1 shadow-inner">
                  <motion.div 
                    className="bg-nexus-accent h-full shadow-[0_0_20px_rgba(255,99,33,0.4)]"
                    animate={{ width: ['0%', '100%'] }}
                    transition={{ duration: 10, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            ) : result ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="premium-card p-8 text-center group hover:border-nexus-accent transition-all duration-500">
                    <div className="text-5xl font-black text-nexus-accent mb-2 group-hover:scale-110 transition-transform duration-500">{result.pagesAnalyzed}</div>
                    <div className="text-[10px] text-text-muted uppercase font-black tracking-widest">Pages</div>
                  </div>
                  <div className="premium-card p-8 text-center group hover:border-nexus-danger transition-all duration-500">
                    <div className="text-5xl font-black text-nexus-danger mb-2 group-hover:scale-110 transition-transform duration-500">{result.summary.brokenLinks}</div>
                    <div className="text-[10px] text-text-muted uppercase font-black tracking-widest">404</div>
                  </div>
                  <div className="premium-card p-8 text-center group hover:border-nexus-warning transition-all duration-500">
                    <div className="text-5xl font-black text-text-main mb-2 group-hover:scale-110 transition-transform duration-500">{result.summary.duplicateContent}</div>
                    <div className="text-[10px] text-text-muted uppercase font-black tracking-widest">Doublons</div>
                  </div>
                  <div className="premium-card p-8 text-center group hover:border-nexus-success transition-all duration-500">
                    <div className="text-5xl font-black text-nexus-success mb-2 group-hover:scale-110 transition-transform duration-500">{result.summary.missingMeta}</div>
                    <div className="text-[10px] text-text-muted uppercase font-black tracking-widest">Meta</div>
                  </div>
                </div>

                <div className="premium-card p-12 md:p-16 relative overflow-hidden bg-text-main text-bg-main shadow-2xl">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-accent/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                  <h3 className="text-3xl font-black mb-8 flex items-center gap-6 uppercase tracking-tighter text-bg-main relative z-10">
                    <BarChart3 className="text-nexus-accent" size={36} />
                    Analyse Globale
                  </h3>
                  <p className="text-2xl text-bg-main/90 font-bold leading-relaxed italic relative z-10">"{result.globalAnalysis}"</p>
                </div>

                <div className="premium-card overflow-hidden p-0">
                  <div className="p-10 border-b border-border-main flex justify-between items-center bg-bg-surface/50">
                    <h3 className="text-2xl font-black flex items-center gap-6 text-text-main uppercase tracking-tighter">
                      <Layout size={32} className="text-nexus-accent" />
                      Détails par URL
                    </h3>
                    <span className="px-6 py-2 rounded-2xl bg-bg-main border border-border-main text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">{result.pages.length} URLs</span>
                  </div>
                  <div className="divide-y divide-border-main max-h-[800px] overflow-y-auto custom-scrollbar">
                    {result.pages.map((page, idx) => (
                      <div key={idx} className="p-10 hover:bg-bg-surface transition-all group">
                        <div className="flex justify-between items-start mb-8">
                          <div className="flex-grow min-w-0 pr-12">
                            <div className="text-xl font-black truncate group-hover:text-nexus-accent transition-colors text-text-main uppercase tracking-tight mb-3">{page.title}</div>
                            <div className="text-[10px] text-text-muted truncate font-black uppercase tracking-widest opacity-60">{page.url}</div>
                          </div>
                          <div className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm ${page.status === 200 ? 'bg-nexus-success/10 text-nexus-success border border-nexus-success/20' : 'bg-nexus-danger/10 text-nexus-danger border border-nexus-danger/20'}`}>
                            {page.status}
                          </div>
                        </div>
                        <div className="flex items-center gap-10">
                          <div className="flex-grow bg-bg-main h-4 rounded-full overflow-hidden border border-border-main p-1 shadow-inner">
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ${page.seoScore > 80 ? 'bg-nexus-success' : page.seoScore > 50 ? 'bg-nexus-warning' : 'bg-nexus-danger'}`}
                              style={{ width: `${page.seoScore}%` }}
                            />
                          </div>
                          <span className="text-xl font-black text-text-main min-w-[4rem] text-right">{page.seoScore}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="premium-card p-24 flex flex-col items-center justify-center text-center space-y-12 min-h-[600px] bg-bg-surface/50 relative overflow-hidden group">
                <div className="absolute inset-0 bg-nexus-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <RefreshCw size={160} className="text-text-main opacity-10 group-hover:opacity-20 transition-opacity duration-1000" />
                <p className="text-4xl font-black uppercase tracking-tighter text-text-main max-w-md mx-auto leading-tight relative z-10">Configurez les options et lancez l'exploration.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Crawler;
