import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Search, 
  Loader2, 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  BarChart3, 
  Activity,
  Shield,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import ToolInfo from '../components/ToolInfo';

const SiteExplorer = () => {
  const [url, setUrl] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [result, setResult] = React.useState<any | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsAnalyzing(true);
    setResult(null);

    // Simulate API call
    setTimeout(() => {
      setResult({
        domain: url.replace('https://', '').replace('http://', '').split('/')[0],
        dr: 42,
        traffic: '12.5k',
        keywords: 850,
        backlinks: '1.2k',
        topKeywords: [
          { keyword: 'agence seo lyon', position: 1, volume: '1.2k', kd: 45 },
          { keyword: 'consultant seo', position: 3, volume: '850', kd: 38 },
          { keyword: 'audit seo gratuit', position: 5, volume: '2.4k', kd: 52 },
        ],
        competitors: [
          { name: 'concurrent1.fr', overlap: '65%' },
          { name: 'concurrent2.com', overlap: '42%' },
          { name: 'concurrent3.net', overlap: '38%' },
        ]
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen pt-20 lg:pt-8 pb-20 px-4 lg:pl-72">
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-12">
          <ToolInfo 
            title="Site Explorer"
            description="L'outil Site Explorer vous permet d'analyser en profondeur n'importe quel domaine ou URL. Découvrez le profil de liens, les mots-clés organiques et le trafic estimé de vos concurrents."
            benefit="Identifiez les stratégies gagnantes de vos concurrents. Découvrez quels mots-clés leur apportent le plus de trafic et quels sites font des liens vers eux pour copier leur succès."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-line-blueprint/5 border border-line-blueprint/10 text-[10px] font-bold text-primary-orange mb-4 uppercase tracking-widest"
          >
            <Globe size={12} />
            <span>EXPLORATEUR DE DOMAINE</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-text-dark mb-4 uppercase leading-none">
            ESPIONNEZ VOS <span className="text-primary-orange">CONCURRENTS.</span>
          </h1>
          <p className="text-lg text-text-muted max-w-2xl font-medium leading-relaxed">
            Analysez n'importe quel site web pour découvrir ses secrets de référencement et ses sources de trafic.
          </p>
        </div>

        <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-[40px] p-8 md:p-12 mb-16">
          <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Globe className="text-text-dark/20 w-6 h-6" />
              </div>
              <input
                type="url"
                required
                placeholder="https://exemple-concurrent.fr"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-5 pl-16 pr-8 text-lg font-bold focus:outline-none focus:border-primary-orange transition-all uppercase tracking-tight"
              />
            </div>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="bg-primary-orange text-white px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 shadow-xl shadow-primary-orange/20"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>ANALYSE EN COURS...</span>
                </>
              ) : (
                <>
                  <span>EXPLORER LE SITE</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="space-y-8"
            >
              {/* Domain Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border border-line-blueprint/20 rounded-[32px] p-8 shadow-sm">
                  <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-2">Domain Rating</h3>
                  <p className="text-4xl font-black text-text-dark tracking-tighter">{result.dr}</p>
                  <div className="w-full h-2 bg-line-blueprint/10 rounded-full mt-4 overflow-hidden">
                    <div className="h-full bg-primary-orange" style={{ width: `${result.dr}%` }} />
                  </div>
                </div>
                <div className="bg-white border border-line-blueprint/20 rounded-[32px] p-8 shadow-sm">
                  <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-2">Trafic Organique</h3>
                  <p className="text-4xl font-black text-text-dark tracking-tighter">{result.traffic}</p>
                  <p className="text-[10px] text-emerald-500 font-black mt-2 uppercase tracking-widest">+12% ce mois</p>
                </div>
                <div className="bg-white border border-line-blueprint/20 rounded-[32px] p-8 shadow-sm">
                  <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-2">Mots-clés</h3>
                  <p className="text-4xl font-black text-text-dark tracking-tighter">{result.keywords}</p>
                  <p className="text-[10px] text-text-muted font-bold mt-2 uppercase tracking-widest">Indexés sur Google</p>
                </div>
                <div className="bg-white border border-line-blueprint/20 rounded-[32px] p-8 shadow-sm">
                  <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-2">Backlinks</h3>
                  <p className="text-4xl font-black text-text-dark tracking-tighter">{result.backlinks}</p>
                  <p className="text-[10px] text-text-muted font-bold mt-2 uppercase tracking-widest">Domaines référents</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Top Keywords */}
                <div className="bg-white border border-line-blueprint/20 rounded-[40px] p-8 md:p-10 shadow-sm">
                  <h3 className="text-xl font-black text-text-dark uppercase tracking-tight mb-8">Mots-clés Organiques</h3>
                  <div className="space-y-4">
                    {result.topKeywords.map((kw: any) => (
                      <div key={kw.keyword} className="flex items-center justify-between p-4 rounded-2xl border border-line-blueprint/10">
                        <div>
                          <p className="text-sm font-bold text-text-dark uppercase tracking-tight">{kw.keyword}</p>
                          <p className="text-[10px] text-text-muted font-medium">Volume: {kw.volume}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-primary-orange">#{kw.position}</p>
                          <p className="text-[10px] text-text-muted font-bold">KD: {kw.kd}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Competitors */}
                <div className="bg-white border border-line-blueprint/20 rounded-[40px] p-8 md:p-10 shadow-sm">
                  <h3 className="text-xl font-black text-text-dark uppercase tracking-tight mb-8">Concurrents Directs</h3>
                  <div className="space-y-4">
                    {result.competitors.map((comp: any) => (
                      <div key={comp.name} className="flex items-center justify-between p-4 rounded-2xl border border-line-blueprint/10">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-text-dark flex items-center justify-center text-white">
                            <Globe size={14} />
                          </div>
                          <p className="text-sm font-bold text-text-dark uppercase tracking-tight">{comp.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-text-dark">{comp.overlap}</p>
                          <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">Chevauchement</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SiteExplorer;
