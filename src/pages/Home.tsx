import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Zap, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [url, setUrl] = React.useState('');
  const navigate = useNavigate();

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      navigate(`/audit?url=${encodeURIComponent(url)}`);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-nexus-accent/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-nexus-accent/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              <Sparkles size={12} />
              <span>Intelligence SXO & SEO de Nouvelle Génération</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.9] uppercase">
              Optimisez l'expérience <br />
              <span className="text-nexus-accent">SXO & LLM</span> de votre site.
            </h1>
            
            <p className="text-xl text-text-muted max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              Nexus analyse, diagnostique et recommande les meilleures stratégies pour dominer les moteurs de recherche et les IA génératives.
            </p>

            {/* Prominent Analysis Form */}
            <div className="max-w-2xl mx-auto mb-20">
              <form onSubmit={handleAnalyze} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-nexus-accent/20 to-nexus-accent/10 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                <div className="relative flex flex-col md:flex-row gap-3 p-2 bg-bg-surface border border-border-main rounded-[2rem] shadow-2xl">
                  <div className="flex-1 relative">
                    <Globe className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted/40" size={20} />
                    <input
                      type="url"
                      required
                      placeholder="Entrez l'URL de votre site web..."
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full bg-transparent border-none rounded-2xl py-5 pl-16 pr-6 text-text-main placeholder:text-text-muted/50 focus:ring-0 font-bold text-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-nexus-accent text-white px-10 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl shadow-nexus-accent/20"
                  >
                    Lancer l'Audit SXO
                    <ArrowRight size={20} />
                  </button>
                </div>
              </form>
              <div className="mt-6 flex items-center justify-center gap-8 text-[10px] font-bold text-text-muted/60 uppercase tracking-widest">
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-nexus-success" /> Analyse Gratuite</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-nexus-success" /> Rapport Instantané</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-nexus-success" /> Conseils Actionnables</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tunnel de Vente / Process Section */}
      <section className="py-32 bg-bg-surface border-y border-border-main relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-[10px] font-bold text-nexus-accent uppercase tracking-[0.4em] mb-4">Notre Processus</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter text-text-main uppercase">Comment Nexus <span className="text-nexus-accent">Propulse</span> votre site.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-border-main -translate-y-1/2 z-0" />
            
            {[
              { 
                step: "01", 
                title: "Scan Profond", 
                desc: "Extraction complète des données techniques et sémantiques.",
                icon: <Search className="text-nexus-accent" size={24} />
              },
              { 
                step: "02", 
                title: "Analyse Densité", 
                desc: "Étude de la pertinence lexicale et de l'intention de recherche.",
                icon: <BarChart3 className="text-nexus-accent" size={24} />
              },
              { 
                step: "03", 
                title: "Diagnostic", 
                desc: "Identification des erreurs critiques et des opportunités GEO.",
                icon: <ShieldCheck className="text-nexus-accent" size={24} />
              },
              { 
                step: "04", 
                title: "Recommandations", 
                desc: "Plan d'action priorisé pour maximiser votre ROI.",
                icon: <Zap className="text-nexus-accent" size={24} />
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10"
              >
                <div className="premium-card p-10 text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-bg-main border border-border-main flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:border-nexus-accent/30 transition-all duration-500 shadow-sm">
                    {item.icon}
                  </div>
                  <div className="text-[10px] font-black text-nexus-accent mb-4 tracking-widest uppercase">Étape {item.step}</div>
                  <h4 className="text-xl font-black text-text-main mb-4 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-sm text-text-muted font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-text-main mb-8 uppercase leading-[0.9]">
                L'intelligence <span className="text-nexus-accent">SXO</span> <br />
                au service de votre croissance.
              </h2>
              <p className="text-lg text-text-muted mb-10 font-medium leading-relaxed">
                Nexus ne se contente pas de lister des erreurs. Nous analysons comment les utilisateurs et les intelligences artificielles interagissent avec votre contenu pour vous offrir une visibilité sans précédent.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Optimisation GEO (Generative Engine Optimization)", desc: "Soyez la source de référence pour ChatGPT et Perplexity." },
                  { title: "Analyse de l'Intention de Recherche", desc: "Comprenez ce que vos clients cherchent réellement." },
                  { title: "Performance Core Web Vitals", desc: "Une vitesse foudroyante pour une expérience parfaite." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-bg-surface border border-border-main flex items-center justify-center text-nexus-accent group-hover:bg-nexus-accent group-hover:text-white transition-all duration-300">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main uppercase tracking-tight">{item.title}</h4>
                      <p className="text-sm text-text-muted font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="premium-card p-4 shadow-2xl relative z-10 overflow-hidden">
                <div className="bg-bg-main rounded-2xl border border-border-main overflow-hidden">
                  <div className="p-4 border-b border-border-main flex items-center justify-between bg-bg-surface/50">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                      <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
                    </div>
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">nexus-intelligence-dashboard.v2</div>
                  </div>
                  <div className="p-8 space-y-8">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-[10px] font-bold text-nexus-accent uppercase tracking-widest mb-1">Score SXO Global</div>
                        <div className="text-6xl font-black tracking-tighter text-text-main">94<span className="text-2xl text-text-muted">/100</span></div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-bold text-nexus-success uppercase tracking-widest mb-1">Statut</div>
                        <div className="px-3 py-1 rounded-full bg-nexus-success/10 border border-nexus-success/20 text-[10px] font-bold text-nexus-success uppercase">Optimisé</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Performance', val: 98 },
                        { label: 'SEO Technique', val: 92 },
                        { label: 'Expérience UX', val: 95 },
                        { label: 'Visibilité GEO', val: 89 }
                      ].map((stat) => (
                        <div key={stat.label} className="p-4 bg-bg-surface rounded-xl border border-border-main">
                          <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">{stat.label}</div>
                          <div className="h-1 bg-bg-main rounded-full overflow-hidden">
                            <div className="h-full bg-nexus-accent" style={{ width: `${stat.val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-nexus-accent/5 border border-nexus-accent/10 rounded-xl">
                      <div className="flex items-center gap-2 text-nexus-accent mb-2">
                        <Sparkles size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Conseil IA</span>
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed italic font-medium">
                        "Votre contenu est hautement cité par ChatGPT. Renforcez vos données structurées pour apparaître dans les AI Overviews de Google."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-nexus-accent/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-nexus-accent/5 rounded-full blur-3xl animate-pulse delay-1000" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-24 px-4 border-t border-border-main bg-bg-surface">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.5em] mb-16">Ils font confiance à NEXUS SXO :</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="text-3xl font-black tracking-tighter text-text-main">ERAM</div>
            <div className="text-3xl font-black tracking-tighter text-text-main">CONTENTSQUARE</div>
            <div className="text-3xl font-black tracking-tighter text-text-main">DECATHLON</div>
            <div className="text-3xl font-black tracking-tighter text-text-main">L'OREAL</div>
            <div className="text-3xl font-black tracking-tighter text-text-main">RENAULT</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
