import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Loader2, 
  ArrowRight, 
  Zap, 
  Target, 
  HelpCircle, 
  Layers, 
  MessageSquare, 
  Download, 
  Copy, 
  CheckCircle2, 
  Info,
  Sparkles,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { generateKeywords, KeywordAnalysisResult } from '../services/seoService';

const Keywords = () => {
  const [query, setQuery] = React.useState('');
  const [context, setContext] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState<KeywordAnalysisResult | null>(null);
  const [copied, setCopied] = React.useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsGenerating(true);
    setResult(null);

    try {
      const data = await generateKeywords(query, context);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `
Mots-clés pour : ${result.query}
Intention : ${result.intent}
Synonymes : ${result.synonyms.join(', ')}
Champ Lexical : ${result.lexicalField.join(', ')}
Longue Traîne : ${result.longTail.join(', ')}
Questions : ${result.questions.join(', ')}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportCSV = () => {
    if (!result) return;
    const headers = "Keyword,Type\n";
    const rows = [
      ...result.synonyms.map(s => `"${s}",Synonyme`),
      ...result.derived.map(d => `"${d}",Dérivé`),
      ...result.lexicalField.map(l => `"${l}",Champ Lexical`),
      ...result.intentKeywords.map(i => `"${i}",Intention`),
      ...result.longTail.map(lt => `"${lt}",Longue Traîne`),
    ].join("\n");
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `keywords-${result.query.replace(/\s+/g, '-')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <Sparkles size={12} />
          <span>Générateur de Mots-clés IA</span>
        </motion.div>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          Trouvez les bons <br />
          <span className="text-nexus-accent">mots-clés.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
          Analysez l'intention de recherche, étendez votre champ lexical et identifiez les opportunités de longue traîne avec l'intelligence Nexus.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card p-8 md:p-12"
        >
          <form onSubmit={handleGenerate} className="space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Thématique ou Mot-clé</label>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow group">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted/40 group-focus-within:text-nexus-accent transition-colors w-6 h-6" />
                  <input
                    type="text"
                    required
                    placeholder="Entrez un mot-clé ou une expression..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="input-premium pl-16 text-xl"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="btn-primary px-10 py-6 text-base group disabled:opacity-50 uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                >
                  {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                  Générer
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-6 pt-4 border-t border-border-main/50">
              <div className="flex-grow w-full space-y-3">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Contexte (Optionnel)</label>
                <input
                  type="text"
                  placeholder="Ex: fruit, métier, sport, e-commerce..."
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  className="input-premium py-4 text-base"
                />
              </div>
              <div className="flex items-center gap-3 text-[10px] text-text-muted uppercase font-black tracking-[0.2em] whitespace-nowrap mt-8">
                <Info size={14} className="text-nexus-accent" />
                <span>Précision accrue</span>
              </div>
            </div>
          </form>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {isGenerating ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32 space-y-10 premium-card bg-bg-surface/50"
          >
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-8 border-border-main/20 border-t-nexus-accent animate-spin" />
              <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-nexus-accent w-12 h-12" />
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-black mb-4 text-text-main uppercase tracking-tighter">Analyse sémantique...</h3>
              <p className="text-text-muted font-bold uppercase tracking-widest text-[10px] animate-pulse">L'IA explore les intentions pour "{query}"</p>
            </div>
          </motion.div>
        ) : result ? (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Header Result */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 premium-card p-8 md:p-12 bg-text-main border-0 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-accent/20 blur-[100px] rounded-full -mr-20 -mt-20 opacity-50" />
              <div className="flex items-center gap-8 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-nexus-accent flex items-center justify-center shadow-lg shadow-nexus-accent/20 text-white">
                  <Target size={40} />
                </div>
                <div>
                  <h2 className="text-4xl md:text-5xl font-black mb-3 uppercase tracking-tighter text-white">{result.query}</h2>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] uppercase font-black text-white/40 tracking-[0.2em]">Intention :</span>
                    <span className="px-5 py-2 rounded-xl bg-white/10 text-white text-xs font-black uppercase tracking-widest border border-white/10">
                      {result.intent}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 relative z-10">
                <button onClick={handleCopy} className="p-5 bg-white/5 hover:bg-nexus-accent text-white rounded-2xl transition-all relative group border border-white/10">
                  {copied ? <CheckCircle2 /> : <Copy />}
                  <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-white text-text-main text-[10px] font-black rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-2xl uppercase tracking-widest pointer-events-none">Copier</span>
                </button>
                <button onClick={handleExportCSV} className="p-5 bg-white/5 hover:bg-nexus-accent text-white rounded-2xl transition-all relative group border border-white/10">
                  <Download />
                  <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-white text-text-main text-[10px] font-black rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-2xl uppercase tracking-widest whitespace-nowrap pointer-events-none">Export CSV</span>
                </button>
              </div>
            </div>

            {/* Grid Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Synonyms & Derived */}
              <div className="premium-card p-8 space-y-8">
                <div className="flex items-center gap-4 text-text-main">
                  <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                    <Layers size={20} />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-[10px]">Synonymes & Dérivés</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[...result.synonyms, ...result.derived].map((kw, i) => (
                    <span key={i} className="px-5 py-2.5 bg-bg-main border border-border-main rounded-2xl text-sm font-bold text-text-main hover:border-nexus-accent transition-all cursor-default uppercase tracking-tight">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Lexical Field */}
              <div className="premium-card p-8 space-y-8">
                <div className="flex items-center gap-4 text-text-main">
                  <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                    <Zap size={20} />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-[10px]">Champ Lexical</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {result.lexicalField.map((kw, i) => (
                    <span key={i} className="px-5 py-2.5 bg-nexus-accent/5 border border-nexus-accent/20 rounded-2xl text-sm font-bold text-text-main hover:border-nexus-accent transition-all cursor-default uppercase tracking-tight">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Intent Keywords */}
              <div className="premium-card p-8 space-y-8">
                <div className="flex items-center gap-4 text-text-main">
                  <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-[10px]">Mots-clés d'Intention</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {result.intentKeywords.map((kw, i) => (
                    <span key={i} className="px-5 py-2.5 bg-bg-main border border-border-main rounded-2xl text-sm font-bold text-text-main hover:border-nexus-accent transition-all cursor-default uppercase tracking-tight">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Long Tail */}
              <div className="lg:col-span-2 premium-card p-8 space-y-8">
                <div className="flex items-center gap-4 text-text-main">
                  <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                    <ArrowRight size={20} />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-[10px]">Opportunités Longue Traîne</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.longTail.map((kw, i) => (
                    <div key={i} className="flex items-center gap-5 p-6 rounded-[2rem] bg-bg-main border border-border-main hover:border-nexus-accent transition-all group">
                      <div className="w-3 h-3 rounded-full bg-nexus-accent shadow-[0_0_10px_rgba(255,99,33,0.4)]" />
                      <span className="text-base font-black text-text-main group-hover:text-nexus-accent transition-colors uppercase tracking-tight">{kw}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Questions */}
              <div className="premium-card p-8 space-y-8">
                <div className="flex items-center gap-4 text-text-main">
                  <div className="w-10 h-10 rounded-xl bg-nexus-accent/10 flex items-center justify-center text-nexus-accent">
                    <HelpCircle size={20} />
                  </div>
                  <h3 className="font-black uppercase tracking-widest text-[10px]">Questions liées (PAA)</h3>
                </div>
                <div className="space-y-6">
                  {result.questions.map((q, i) => (
                    <div key={i} className="flex gap-5 text-sm font-bold text-text-muted hover:text-text-main transition-all group cursor-default">
                      <MessageSquare size={18} className="flex-shrink-0 mt-1 text-nexus-accent group-hover:scale-110 transition-transform" />
                      <span className="leading-relaxed">{q}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="py-32 text-center opacity-10">
            <Search size={120} className="mx-auto mb-8 text-text-main" />
            <p className="text-3xl font-black uppercase tracking-tighter text-text-main max-w-md mx-auto leading-tight">Entrez un mot-clé pour commencer l'analyse sémantique.</p>
          </div>
        )}
      </AnimatePresence>

      {/* Educational Section */}
      <div className="mt-40 pt-32 border-t border-border-main space-y-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 text-text-main leading-[0.85] uppercase">Optimisez votre <br /><span className="text-nexus-accent">sémantique.</span></h2>
          <p className="text-xl text-text-muted font-medium leading-relaxed">
            Un bon référencement commence par le choix des bons mots-clés. Notre IA analyse l'intention pour proposer des expressions stratégiques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-bg-surface border border-border-main flex items-center justify-center text-text-main shadow-sm">
              <Zap size={32} className="text-nexus-accent" />
            </div>
            <h4 className="text-2xl font-black text-text-main uppercase tracking-tight">Champ Lexical Étendu</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              En variant le vocabulaire autour d’un mot-clé, vous renforcez la pertinence de votre page tout en optimisant l’expérience utilisateur.
            </p>
          </div>
          <div className="space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-bg-surface border border-border-main flex items-center justify-center text-text-main shadow-sm">
              <Target size={32} className="text-nexus-accent" />
            </div>
            <h4 className="text-2xl font-black text-text-main uppercase tracking-tight">Intention de Recherche</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              Notre outil détecte des expressions équivalentes ou dérivées et identifie celles qui correspondent à l’intention réelle de l’utilisateur.
            </p>
          </div>
          <div className="space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-bg-surface border border-border-main flex items-center justify-center text-text-main shadow-sm">
              <TrendingUp size={32} className="text-nexus-accent" />
            </div>
            <h4 className="text-2xl font-black text-text-main uppercase tracking-tight">Longue Traîne</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              Les mots-clés de longue traîne sont moins concurrentiels et attirent un trafic qualifié, augmentant vos chances de conversion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Keywords;
