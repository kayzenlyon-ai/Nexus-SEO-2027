import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Zap, Star, Shield, Building2, ArrowRight, HelpCircle, ChevronDown, Globe, Cpu, Layout, Code, Plus, Minus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [activeTab, setActiveTab] = useState<'web' | 'api'>('web');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const webPlans = [
    {
      name: "Découverte",
      price: "0",
      desc: "Idéal pour tester les fonctionnalités de base.",
      features: [
        "20 analyses de pages / mois",
        "8 crédits IA / mois",
        "Comparaisons de pages SEO",
        "3 analyses dynamiques (JS)",
        "5 contextes mots-clés / page",
      ],
      cta: "Commencer Gratuitement",
      popular: false,
    },
    {
      name: "Plus",
      price: isYearly ? "24" : "29",
      desc: "Tarif avantageux pour les fonctionnalités avancées.",
      features: [
        "Analyses illimitées",
        "100 crédits IA / mois",
        "100 analyses dynamiques (JS)",
        "50 contextes mots-clés / page",
        "50 exports PDF / mois",
        "GEO Brand Radar (10/mois)",
      ],
      cta: "Choisir Plus",
      popular: true,
    },
    {
      name: "Agences",
      price: isYearly ? "65" : "79",
      desc: "Idéal pour les pros du SEO et de la création web.",
      features: [
        "500 crédits IA / mois",
        "500 analyses dynamiques (JS)",
        "100 contextes mots-clés / page",
        "Exports PDF illimités",
        "Crawler (10 000 URLs / mois)",
        "Rapports Marque Blanche",
      ],
      cta: "Choisir Agences",
      popular: false,
    },
  ];

  const apiPlans = [
    {
      name: "API Test",
      price: "0",
      desc: "Testez l'API sans débourser un centime.",
      features: [
        "100 accès / mois",
        "20 crédits IA / mois",
        "Format JSON performant",
      ],
      cta: "Tester l'API",
      popular: false,
    },
    {
      name: "API Pro",
      price: isYearly ? "39" : "49",
      desc: "Pour les petites structures.",
      features: [
        "10 000 accès / mois",
        "500 crédits IA / mois",
        "0,005 € / requête sup.",
      ],
      cta: "Choisir API Pro",
      popular: true,
    },
    {
      name: "API Enterprise",
      price: isYearly ? "124" : "149",
      desc: "Traitement de gros volumes.",
      features: [
        "100 000 accès / mois",
        "5 000 crédits IA / mois",
        "Support dédié",
      ],
      cta: "Choisir API Enterprise",
      popular: false,
    }
  ];

  const faqs = [
    {
      q: "Qu'est-ce que le GEO (Generative Engine Optimization) ?",
      a: "Le GEO est l'optimisation de votre contenu pour les moteurs de recherche basés sur l'IA comme ChatGPT Search, Gemini et Perplexity. NEXUS est le premier outil à intégrer ces métriques."
    },
    {
      q: "Puis-je résilier à tout moment ?",
      a: "Oui, tous nos abonnements sont sans engagement. Vous pouvez résilier en un clic depuis votre dashboard."
    },
    {
      q: "Les rapports sont-ils personnalisables ?",
      a: "À partir de l'offre Agences, vous pouvez générer des rapports PDF en marque blanche avec votre propre logo et vos couleurs."
    }
  ];

  const currentPlans = activeTab === 'web' ? webPlans : apiPlans;

  return (
    <div className="bg-bg-main min-h-screen pt-32 pb-20 px-4 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nexus-primary/10 border border-nexus-primary/20 text-[10px] font-bold text-nexus-primary mb-6 uppercase tracking-widest"
          >
            <Sparkles size={12} />
            <span>Tarifs Transparents</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-text-main mb-6 leading-[1]">
            Des plans adaptés à <br className="hidden md:block" />
            <span className="text-nexus-primary">votre croissance.</span>
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto font-medium">
            Trouvez le plan qui correspond à vos ambitions digitales, de l'offre gratuite aux solutions entreprises.
          </p>
        </div>

        {/* Toggle Switcher */}
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className={`text-sm font-semibold ${!isYearly ? 'text-text-main' : 'text-text-muted'}`}>Mensuel</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-12 h-6 rounded-full bg-border-main relative transition-colors hover:bg-border-main/80"
            >
              <motion.div
                animate={{ x: isYearly ? 24 : 4 }}
                className="absolute top-1 left-0 w-4 h-4 rounded-full bg-nexus-primary shadow-sm"
              />
            </button>
            <span className={`text-sm font-semibold ${isYearly ? 'text-text-main' : 'text-text-muted'}`}>
              Annuel <span className="text-nexus-primary text-xs ml-1">-20%</span>
            </span>
          </div>

          <div className="bg-bg-surface p-1.5 rounded-2xl flex gap-1 border border-border-main shadow-inner bg-bg-main/50 backdrop-blur-sm">
            <button
              onClick={() => setActiveTab('web')}
              className={`px-8 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'web' 
                  ? 'bg-nexus-primary text-white shadow-xl shadow-nexus-primary/20' 
                  : 'text-text-muted hover:text-text-main hover:bg-bg-surface'
              }`}
            >
              Plateforme Web
            </button>
            <button
              onClick={() => setActiveTab('api')}
              className={`px-8 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'api' 
                  ? 'bg-nexus-primary text-white shadow-xl shadow-nexus-primary/20' 
                  : 'text-text-muted hover:text-text-main hover:bg-bg-surface'
              }`}
            >
              API Développeur
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
          {currentPlans.map((plan, i) => (
            <motion.div
              key={`${activeTab}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-10 rounded-[3rem] border transition-all duration-500 ${
                plan.popular 
                  ? 'border-nexus-primary shadow-2xl shadow-nexus-primary/10 ring-1 ring-nexus-primary/20' 
                  : 'border-border-main hover:border-nexus-primary/30'
              } bg-bg-surface group overflow-hidden`}
            >
              {plan.popular && (
                <>
                  <div className="absolute top-0 right-0 bg-nexus-primary text-white text-[10px] font-bold px-6 py-2 rounded-bl-3xl uppercase tracking-widest shadow-lg z-20">
                    Plus Populaire
                  </div>
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-nexus-primary/10 blur-[80px] rounded-full group-hover:scale-125 transition-transform duration-1000" />
                </>
              )}

              <div className="mb-10">
                <h3 className="text-3xl font-bold text-text-main mb-3 tracking-tight">{plan.name}</h3>
                <p className="text-base text-text-muted font-medium leading-relaxed">{plan.desc}</p>
              </div>

              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-6xl font-bold text-text-main tracking-tighter">{plan.price}€</span>
                <span className="text-text-muted text-base font-bold uppercase tracking-widest opacity-50">/mois</span>
              </div>

              <div className="space-y-5 mb-12 flex-grow">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4 text-base font-medium text-text-main/80">
                    <div className="w-6 h-6 rounded-full bg-nexus-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-nexus-primary group-hover:text-white transition-colors duration-300">
                      <Check size={14} className="text-nexus-primary group-hover:text-white" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-6 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                  plan.popular 
                    ? 'bg-nexus-primary text-white shadow-2xl shadow-nexus-primary/30 hover:bg-nexus-primary/90 hover:scale-[1.02]' 
                    : 'bg-bg-main text-text-main border-2 border-border-main hover:border-nexus-primary hover:bg-bg-surface'
                }`}
              >
                {plan.cta}
                <ArrowRight size={20} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-text-main">
              Questions <span className="text-nexus-primary">fréquentes.</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-bg-surface rounded-3xl border border-border-main overflow-hidden transition-all duration-300 hover:border-nexus-primary/20">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-8 flex items-center justify-between text-left group"
                >
                  <span className="text-lg font-bold text-text-main tracking-tight">{faq.q}</span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${openFaq === i ? 'bg-nexus-primary text-white' : 'bg-bg-main text-text-main group-hover:bg-nexus-primary/10'}`}>
                    {openFaq === i ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-8 pt-0 text-text-muted font-medium leading-relaxed text-base">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Section */}
        <div className="mt-40 text-center">
          <h2 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.5em] mb-16">Propulsé par Stripe & Gemini</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="text-4xl font-black tracking-tighter text-text-main">VISA</div>
            <div className="text-4xl font-black tracking-tighter text-text-main">MASTERCARD</div>
            <div className="text-4xl font-black tracking-tighter text-text-main">PAYPAL</div>
            <div className="text-4xl font-black tracking-tighter text-text-main">AMEX</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
