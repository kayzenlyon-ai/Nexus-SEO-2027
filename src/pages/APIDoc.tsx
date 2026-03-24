import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Code, Zap, Search, Globe, Database, Terminal, CheckCircle2, ArrowRight, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';

const APIDoc = () => {
  const services = [
    {
      title: "L'analyse de pages",
      desc: "Toutes les données de Kayzen Lyon pour l'optimisation SEO de vos pages.",
      icon: Search,
      features: [
        "Puissant classement des mots-clés de la page",
        "Mise en avant de toutes les erreurs techniques",
        "Accès aux fonctionnalités d'IA générative",
        "Analyse des pages publiées ou non publiées",
        "Audit SEO et classement des liens et des images",
        "Informations réseau détaillées"
      ]
    },
    {
      title: "L'analyse de SERP",
      desc: "Pour explorer et analyser en détail les pages de résultats de Google.",
      icon: Globe,
      features: [
        "Liste des premières positions sur Google",
        "Analyse approfondie de la SERP",
        "Analyse on-page des pages de la SERP",
        "Analyse des éléments étendus de la SERP",
        "Classement des meilleurs mots-clés de la SERP",
        "Détection de l'intention de recherche"
      ]
    },
    {
      title: "Génération de mots-clés",
      desc: "Générez des mots-clés optimisés pour le SEO à partir d'une expression.",
      icon: Zap,
      features: [
        "Génération de mots-clés SEO par l'IA",
        "Optimisation pour l'intention de recherche",
        "Contexte des mots-clés et champ lexical",
        "Expressions de longue traîne",
        "Questions populaires associées",
        "Mots-clés dérivés et synonymes"
      ]
    }
  ];

  const codeExample = `https://api.kayzen-lyon.fr/v5?user=xxx&api_password=xxx&url=https://votre-site.com`;

  return (
    <div className="bg-white min-h-screen pt-20 lg:pt-8 pb-20 px-4 lg:pl-72">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-line-blueprint/5 border border-line-blueprint/10 text-[10px] font-bold text-primary-orange mb-4 uppercase tracking-widest"
          >
            <Cpu size={12} />
            <span>POUR LES DÉVELOPPEURS & AGENCES</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-text-dark mb-4 uppercase leading-none">
            UNE API SEO <span className="text-primary-orange">ULTRA-PERFORMANTE.</span>
          </h1>
          <p className="text-lg text-text-muted max-w-3xl font-medium leading-relaxed">
            Depuis plus de 15 ans, nous aidons les créateurs de contenus à optimiser leurs pages. 
            Intégrez la puissance de Kayzen Lyon directement dans vos propres scripts et applications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8 flex flex-col"
            >
              <div className="w-12 h-12 bg-white border border-line-blueprint/10 rounded-xl flex items-center justify-center mb-6">
                <service.icon size={24} className="text-text-dark" />
              </div>
              <h3 className="text-xl font-black mb-3 text-text-dark uppercase tracking-tight">{service.title}</h3>
              <p className="text-sm text-text-muted font-medium mb-6 leading-relaxed">
                {service.desc}
              </p>
              <ul className="space-y-3 flex-grow">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-bold text-text-muted">
                    <CheckCircle2 size={14} className="text-primary-orange flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Technical Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-text-dark mb-6 uppercase leading-none">
              CÔTÉ <span className="text-primary-orange">TECHNIQUE.</span>
            </h2>
            <div className="space-y-4 text-base text-text-muted font-medium leading-relaxed">
              <p>
                L'API de Kayzen Lyon ne nécessite que très peu de temps pour être prise en main. 
                Elle est simple et s'intègre facilement dans de nombreux systèmes ou langages.
              </p>
              <p>
                Il suffit d'effectuer une requête via <strong className="text-text-dark">HTTPS</strong> pour obtenir en quelques instants 
                une analyse complète au format <strong className="text-text-dark">JSON</strong>.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-text-dark border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">JS</div>
                  <div className="w-8 h-8 rounded-full bg-primary-orange border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">PY</div>
                  <div className="w-8 h-8 rounded-full bg-line-blueprint/10 border-2 border-white flex items-center justify-center text-text-dark text-[10px] font-bold">PHP</div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted/50">Compatible tous langages</span>
              </div>
            </div>
          </div>

          <div className="bg-text-dark rounded-3xl p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
              <Terminal className="text-primary-orange" size={32} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <div className="space-y-3 font-mono text-xs">
              <p className="text-white/40">// Exemple de requête d'analyse d'URL</p>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between group/code">
                <code className="text-primary-orange break-all">
                  {codeExample}
                </code>
                <button 
                  onClick={() => navigator.clipboard.writeText(codeExample)}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white"
                >
                  <Copy size={16} />
                </button>
              </div>
              <p className="text-white/40 mt-6">// Réponse JSON (extrait)</p>
              <pre className="text-white/80 overflow-x-auto">
{`{
  "status": "success",
  "url": "https://kayzen-lyon.fr",
  "score": 92,
  "keywords": [
    { "word": "seo", "count": 45, "weight": 8.5 },
    { "word": "audit", "count": 12, "weight": 6.2 }
  ],
  "technical_errors": 0
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary-orange rounded-3xl p-10 md:p-16 text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white mb-6 uppercase leading-none">
            PRÊT À <span className="text-text-dark">INTÉGRER ?</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto font-bold mb-10 uppercase tracking-tight">
            Consultez nos tarifs API et commencez à automatiser vos audits SEO dès aujourd'hui.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/pricing" className="btn-primary px-10 py-4 text-base bg-white text-primary-orange hover:bg-text-dark hover:text-white border-none">
              Voir les tarifs API
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link to="/audit" className="bg-text-dark text-white hover:bg-white hover:text-text-dark transition-all duration-300 font-bold px-10 py-4 rounded-full inline-flex items-center justify-center text-base">
              Tester l'interface
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIDoc;
