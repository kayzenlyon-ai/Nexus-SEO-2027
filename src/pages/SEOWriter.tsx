import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PenTool, 
  Search, 
  Loader2, 
  ArrowRight, 
  FileText, 
  Settings2, 
  User, 
  Database, 
  MessageSquare, 
  CheckCircle2, 
  Copy, 
  Download, 
  Zap,
  Layout,
  Plus,
  Trash2,
  Globe,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { generateSEOContent, SEOContentResult } from '../services/seoService';
import Markdown from 'react-markdown';

const SEOWriter = () => {
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState<SEOContentResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  
  // Form States
  const [targetQuery, setTargetQuery] = React.useState('');
  const [type, setType] = React.useState<'page' | 'section'>('page');
  const [wordCount, setWordCount] = React.useState(800);
  const [authorStyle, setAuthorStyle] = React.useState('Expert SEO pédagogique');
  const [keywords, setKeywords] = React.useState<string[]>([]);
  const [newKeyword, setNewKeyword] = React.useState('');
  const [questions, setQuestions] = React.useState<string[]>([]);
  const [newQuestion, setNewQuestion] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [contextUrl, setContextUrl] = React.useState('');

  const handleAddKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword('');
    }
  };

  const handleAddQuestion = () => {
    if (newQuestion.trim() && !questions.includes(newQuestion.trim())) {
      setQuestions([...questions, newQuestion.trim()]);
      setNewQuestion('');
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetQuery) return;

    setIsGenerating(true);
    setResult(null);

    try {
      const data = await generateSEOContent({
        targetQuery,
        type,
        wordCount,
        authorStyle,
        keywords,
        questions,
        customPrompt,
        contextUrl
      });
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-line-blueprint/5 border border-line-blueprint/10 text-[10px] font-black text-text-dark mb-6 uppercase tracking-widest"
          >
            <PenTool size={14} className="text-primary-orange" />
            <span>RÉDACTEUR SEO IA</span>
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter text-text-dark mb-6 uppercase leading-[0.85]">
            DES PAGES PRÊTES À <span className="text-primary-orange">RANKER.</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto font-bold leading-relaxed">
            Produisez des contenus de haute qualité optimisés pour Google et les citations IA en quelques secondes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Configuration Panel */}
          <div className="lg:col-span-5 space-y-8">
            <form onSubmit={handleGenerate} className="space-y-8">
              {/* Main Query */}
              <div className="bg-white rounded-[40px] p-8 md:p-10 border border-line-blueprint/10 space-y-8 shadow-xl">
                <div className="flex items-center gap-3 text-text-dark mb-2">
                  <Search size={24} className="text-primary-orange" />
                  <h3 className="font-black uppercase tracking-[0.2em] text-[10px]">Requête Cible</h3>
                </div>
                <input
                  type="text"
                  required
                  placeholder="ex: meilleure agence web Nice"
                  value={targetQuery}
                  onChange={(e) => setTargetQuery(e.target.value)}
                  className="w-full bg-line-blueprint/5 border-2 border-line-blueprint/10 rounded-2xl py-5 px-8 text-xl font-bold focus:outline-none focus:border-primary-orange transition-all uppercase tracking-tighter"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setType('page')}
                    className={`py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${type === 'page' ? 'bg-primary-orange border-primary-orange text-white' : 'bg-line-blueprint/5 border-line-blueprint/10 text-text-muted hover:bg-line-blueprint/10'}`}
                  >
                    Page Complète
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('section')}
                    className={`py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${type === 'section' ? 'bg-primary-orange border-primary-orange text-white' : 'bg-line-blueprint/5 border-line-blueprint/10 text-text-muted hover:bg-line-blueprint/10'}`}
                  >
                    Section de Page
                  </button>
                </div>
              </div>

              {/* Content Settings */}
              <div className="bg-white rounded-[40px] p-8 md:p-10 border border-line-blueprint/10 space-y-8 shadow-xl">
                <div className="flex items-center gap-3 text-text-dark mb-2">
                  <Settings2 size={24} className="text-primary-orange" />
                  <h3 className="font-black uppercase tracking-[0.2em] text-[10px]">Configuration</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] text-text-muted uppercase font-black mb-4 tracking-[0.2em]">Nombre de mots cible : {wordCount}</label>
                    <input
                      type="range"
                      min="300"
                      max="2500"
                      step="100"
                      value={wordCount}
                      onChange={(e) => setWordCount(parseInt(e.target.value))}
                      className="w-full accent-primary-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-text-muted uppercase font-black mb-4 tracking-[0.2em]">Style d'auteur</label>
                    <select
                      value={authorStyle}
                      onChange={(e) => setAuthorStyle(e.target.value)}
                      className="w-full bg-line-blueprint/5 border-2 border-line-blueprint/10 rounded-xl py-4 px-4 text-sm font-bold focus:outline-none focus:border-primary-orange uppercase tracking-widest"
                    >
                      <option value="Expert SEO pédagogique">Expert SEO pédagogique</option>
                      <option value="Journaliste tech">Journaliste tech</option>
                      <option value="Copywriter persuasif">Copywriter persuasif</option>
                      <option value="Humoristique et décalé">Humoristique et décalé</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Keywords & Questions */}
              <div className="bg-white rounded-[40px] p-8 md:p-10 border border-line-blueprint/10 space-y-8 shadow-xl">
                <div className="flex items-center gap-3 text-text-dark mb-2">
                  <Layout size={24} className="text-primary-orange" />
                  <h3 className="font-black uppercase tracking-[0.2em] text-[10px]">Sémantique & PAA</h3>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Ajouter un mot-clé..."
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      className="flex-grow bg-line-blueprint/5 border-2 border-line-blueprint/10 rounded-xl py-3 px-6 text-sm font-bold focus:outline-none focus:border-primary-orange uppercase tracking-widest"
                    />
                    <button type="button" onClick={handleAddKeyword} className="p-3 bg-text-dark text-white rounded-xl hover:bg-primary-orange transition-colors">
                      <Plus size={24} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {keywords.map((kw, i) => (
                      <span key={i} className="px-4 py-1.5 bg-primary-orange/10 border-2 border-primary-orange/20 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-3 text-text-dark">
                        {kw}
                        <Trash2 size={12} className="cursor-pointer hover:text-red-500" onClick={() => setKeywords(keywords.filter((_, idx) => idx !== i))} />
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Ajouter une question (PAA)..."
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      className="flex-grow bg-line-blueprint/5 border-2 border-line-blueprint/10 rounded-xl py-3 px-6 text-sm font-bold focus:outline-none focus:border-primary-orange uppercase tracking-widest"
                    />
                    <button type="button" onClick={handleAddQuestion} className="p-3 bg-text-dark text-white rounded-xl hover:bg-primary-orange transition-colors">
                      <Plus size={24} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {questions.map((q, i) => (
                      <span key={i} className="px-4 py-1.5 bg-text-dark/5 border-2 border-text-dark/10 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-3 text-text-dark">
                        {q}
                        <Trash2 size={12} className="cursor-pointer hover:text-red-500" onClick={() => setQuestions(questions.filter((_, idx) => idx !== i))} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Advanced Context */}
              <div className="bg-white rounded-[40px] p-8 md:p-10 border border-line-blueprint/10 space-y-8 shadow-xl">
                <div className="flex items-center gap-3 text-text-dark mb-2">
                  <Database size={24} className="text-primary-orange" />
                  <h3 className="font-black uppercase tracking-[0.2em] text-[10px]">Données & Contexte</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="relative">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted/20 w-5 h-5" />
                    <input
                      type="url"
                      placeholder="URL de contexte (facultatif)"
                      value={contextUrl}
                      onChange={(e) => setContextUrl(e.target.value)}
                      className="w-full bg-line-blueprint/5 border-2 border-line-blueprint/10 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary-orange uppercase tracking-widest"
                    />
                  </div>
                  <textarea
                    placeholder="Prompt personnalisé (ex: s'adresser à des débutants, inclure mon CV...)"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    className="w-full bg-line-blueprint/5 border-2 border-line-blueprint/10 rounded-xl py-4 px-6 text-sm font-bold min-h-[120px] focus:outline-none focus:border-primary-orange uppercase tracking-widest"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full bg-primary-orange text-white py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-3 group disabled:opacity-50 uppercase tracking-widest hover:bg-primary-orange/90 transition-all"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : <PenTool />}
                Rédiger maintenant
                <ArrowRight size={24} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[40px] border border-line-blueprint/10 overflow-hidden p-0 flex flex-col min-h-[800px] shadow-2xl">
              <div className="p-8 border-b-2 border-line-blueprint/10 flex justify-between items-center bg-line-blueprint/5">
                <div className="flex items-center gap-3">
                  <FileText size={24} className="text-primary-orange" />
                  <span className="text-xl font-black text-text-dark uppercase tracking-tighter">Résultat de la Rédaction</span>
                </div>
                {result && (
                  <div className="flex gap-3">
                    <button
                      onClick={handleCopy}
                      className="p-3 bg-white border-2 border-line-blueprint/10 hover:bg-primary-orange hover:text-white rounded-xl transition-all relative group"
                      title="Copier"
                    >
                      {copied ? <CheckCircle2 size={24} className="text-primary-orange" /> : <Copy size={24} />}
                      <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-text-dark text-white text-[10px] font-black rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-xl uppercase tracking-widest">Copier</span>
                    </button>
                    <button
                      className="p-3 bg-white border-2 border-line-blueprint/10 hover:bg-primary-orange hover:text-white rounded-xl transition-all relative group"
                      title="Télécharger"
                    >
                      <Download size={24} />
                      <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-text-dark text-white text-[10px] font-black rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-xl uppercase tracking-widest">Télécharger</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex-grow p-10 overflow-y-auto bg-white">
                <AnimatePresence mode="wait">
                  {isGenerating ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center space-y-10 text-center py-20"
                    >
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full border-8 border-line-blueprint/5 border-t-primary-orange animate-spin" />
                        <PenTool className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-text-dark w-12 h-12" />
                      </div>
                      <div>
                        <h4 className="text-3xl font-black mb-4 text-text-dark uppercase tracking-tighter">Rédaction en cours...</h4>
                        <p className="text-text-muted font-bold max-w-sm uppercase tracking-widest text-xs">Analyse de la SERP, structuration du plan et optimisation sémantique.</p>
                      </div>
                    </motion.div>
                  ) : result ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="prose prose-nexus max-w-none"
                    >
                      <div className="mb-12 p-8 rounded-3xl bg-text-dark text-white border-0 shadow-xl">
                        <h2 className="text-primary-orange text-3xl font-black mt-0 mb-4 uppercase tracking-tighter">{result.title}</h2>
                        <p className="text-base font-bold text-white/60 mb-0 italic">Meta Description : {result.metaDescription}</p>
                      </div>
                      
                      <div className="markdown-body font-bold text-text-dark leading-relaxed text-lg">
                        <Markdown>{result.content}</Markdown>
                      </div>

                      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-3xl bg-line-blueprint/5 border-2 border-line-blueprint/10">
                          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-6">Mots-clés optimisés</h5>
                          <div className="flex flex-wrap gap-3">
                            {result.keywordsUsed.map((kw, i) => (
                              <span key={i} className="px-3 py-1.5 bg-primary-orange/10 text-text-dark border border-primary-orange/20 rounded-lg text-[10px] font-black uppercase tracking-widest">{kw}</span>
                            ))}
                          </div>
                        </div>
                        <div className="p-8 rounded-3xl bg-line-blueprint/5 border-2 border-line-blueprint/10">
                          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-6">Questions traitées</h5>
                          <div className="flex flex-wrap gap-3">
                            {result.questionsAnswered.map((q, i) => (
                              <span key={i} className="px-3 py-1.5 bg-text-dark/10 text-text-dark border border-text-dark/20 rounded-lg text-[10px] font-black uppercase tracking-widest">{q}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-8 opacity-10 py-20">
                      <PenTool size={120} />
                      <p className="text-3xl font-black uppercase tracking-tighter">Configurez votre rédaction à gauche et lancez la génération.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Educational Section */}
        <div className="mt-40 pt-32 border-t-2 border-line-blueprint/10 space-y-32">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter mb-8 text-text-dark uppercase leading-[0.85]">L'IA AU SERVICE DE VOTRE <span className="text-primary-orange">AUTORITÉ.</span></h2>
            <p className="text-xl text-text-muted font-bold leading-relaxed">
              Nexus SEO ne se contente pas de générer du texte. Il crée des contenus structurés pour dominer les SERP et être cité par les moteurs de réponse (GEO).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white rounded-[40px] border border-line-blueprint/10 p-10 space-y-6 shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-line-blueprint/5 flex items-center justify-center text-text-dark">
                <Zap size={32} className="text-primary-orange" />
              </div>
              <h4 className="text-2xl font-black text-text-dark uppercase tracking-tighter">Optimisation GEO</h4>
              <p className="text-base text-text-muted font-bold leading-relaxed">
                Nos contenus sont structurés pour maximiser vos chances d'apparaître dans les citations d'IA comme Perplexity, ChatGPT ou Google AI Overviews.
              </p>
            </div>

            <div className="bg-white rounded-[40px] border border-line-blueprint/10 p-10 space-y-6 shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-line-blueprint/5 flex items-center justify-center text-text-dark">
                <MessageSquare size={32} className="text-primary-orange" />
              </div>
              <h4 className="text-2xl font-black text-text-dark uppercase tracking-tighter">Intégration PAA</h4>
              <p className="text-base text-text-muted font-bold leading-relaxed">
                L'IA identifie et répond aux questions "People Also Ask" pour capter un trafic qualifié et améliorer votre pertinence sémantique.
              </p>
            </div>

            <div className="bg-white rounded-[40px] border border-line-blueprint/10 p-10 space-y-6 shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-line-blueprint/5 flex items-center justify-center text-text-dark">
                <User size={32} className="text-primary-orange" />
              </div>
              <h4 className="text-2xl font-black text-text-dark uppercase tracking-tighter">Autorité d'Auteur</h4>
              <p className="text-base text-text-muted font-bold leading-relaxed">
                Personnalisez le style et l'expertise de l'auteur pour répondre aux critères E-E-A-T de Google et renforcer la confiance des lecteurs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOWriter;
