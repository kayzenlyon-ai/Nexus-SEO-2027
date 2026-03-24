import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PenTool, 
  Search, 
  Loader2, 
  ArrowRight, 
  Zap, 
  Target, 
  BarChart3, 
  Activity,
  Shield,
  ExternalLink,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  BrainCircuit
} from 'lucide-react';
import ToolInfo from '../components/ToolInfo';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

const AIContentHelper = () => {
  const [content, setContent] = React.useState('');
  const [keyword, setKeyword] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;

    setIsAnalyzing(true);
    setError(null);
    setSuggestions(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyse le contenu suivant pour l'optimisation SEO par rapport au mot-clé cible "${keyword}". 
        Contenu : ${content}
        
        Fournis :
        1. Score d'optimisation (0-100)
        2. Analyse de la densité de mots-clés
        3. Suggestions d'amélioration de la structure (Hn)
        4. Suggestions de mots-clés sémantiques à ajouter
        5. Amélioration de la lisibilité et de l'engagement.
        
        Réponds en Markdown structuré avec des titres clairs.`,
        config: {
          systemInstruction: "Tu es un expert en rédaction SEO et en stratégie de contenu. Ton objectif est d'aider l'utilisateur à transformer son texte en un contenu qui ranke #1 sur Google."
        }
      });

      setSuggestions(response.text || "Erreur lors de la génération des suggestions.");
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse du contenu.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-bg-main min-h-screen pt-20 lg:pt-8 pb-20 px-4 lg:pl-72">
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-12">
          <ToolInfo 
            title="AI Content Helper"
            description="L'outil AI Content Helper utilise l'intelligence artificielle pour analyser et améliorer vos textes. Il vérifie l'optimisation sémantique, la structure et la lisibilité pour garantir que votre contenu est prêt pour le top 1 de Google."
            benefit="Ne publiez plus au hasard. Obtenez des recommandations précises sur les mots-clés manquants et les améliorations de structure pour surpasser vos concurrents sur chaque article."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-surface border border-border-main text-[10px] font-bold text-nexus-primary mb-4 uppercase tracking-widest"
          >
            <BrainCircuit size={12} />
            <span>ASSISTANT DE RÉDACTION IA</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter text-text-main mb-4 uppercase leading-none">
            OPTIMISEZ VOTRE <span className="text-nexus-primary">CONTENU.</span>
          </h1>
          <p className="text-lg text-text-muted max-w-2xl font-medium leading-relaxed">
            Améliorez vos textes existants grâce à l'IA pour maximiser leur potentiel de référencement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Section */}
          <div className="space-y-8">
            <div className="bg-bg-surface border border-border-main rounded-[40px] p-8 md:p-10 shadow-sm">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted ml-2">Mot-clé cible (Optionnel)</label>
                  <input
                    type="text"
                    placeholder="ex: agence seo lyon"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full bg-bg-main border border-border-main rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:border-nexus-primary transition-all uppercase tracking-tight text-text-main"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted ml-2">Votre contenu</label>
                  <textarea
                    required
                    rows={12}
                    placeholder="Collez votre texte ici pour l'analyser..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full bg-bg-main border border-border-main rounded-3xl py-6 px-8 text-sm font-medium focus:outline-none focus:border-nexus-primary transition-all leading-relaxed resize-none text-text-main"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isAnalyzing || !content}
                  className="w-full bg-nexus-primary text-white py-5 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100 shadow-xl shadow-nexus-primary/20"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      <span>ANALYSE IA EN COURS...</span>
                    </>
                  ) : (
                    <>
                      <span>ANALYSER ET AMÉLIORER</span>
                      <Sparkles size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              {suggestions ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-bg-surface border border-border-main rounded-[40px] p-8 md:p-10 shadow-sm h-full"
                >
                  <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border-main">
                    <div className="w-10 h-10 rounded-xl bg-nexus-secondary flex items-center justify-center text-white">
                      <CheckCircle2 size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-text-main uppercase tracking-tight">Suggestions IA</h3>
                  </div>
                  <div className="prose prose-sm max-w-none text-text-muted font-medium leading-relaxed prose-headings:text-text-main prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-tight prose-strong:text-text-main">
                    <Markdown>{suggestions}</Markdown>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-bg-surface/50 border border-border-main border-dashed rounded-[40px] p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
                >
                  <div className="w-16 h-16 rounded-3xl bg-bg-main flex items-center justify-center text-text-muted/20 mb-6">
                    <PenTool size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-text-main uppercase tracking-tight mb-2">Prêt à optimiser ?</h3>
                  <p className="text-xs text-text-muted font-medium max-w-xs mx-auto">
                    Collez votre texte à gauche et laissez notre IA vous donner des conseils d'expert pour booster votre SEO.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIContentHelper;
