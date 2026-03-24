import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Target, 
  Zap, 
  TrendingUp, 
  PenTool, 
  Eye, 
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const useCaseData: Record<string, any> = {
  competitive: {
    title: 'Competitive Intelligence',
    description: 'Surpassez vos concurrents en analysant leurs stratégies gagnantes.',
    icon: <Target size={32} />,
    benefits: [
      'Découvrez les mots-clés qui leur apportent le plus de trafic',
      'Analysez leur profil de backlinks pour identifier des opportunités',
      'Suivez leurs changements de positionnement en temps réel',
      'Comparez votre visibilité à la leur sur des segments précis'
    ],
    tools: ['Site Explorer', 'Comparateur SEO', 'Analyse SERP']
  },
  ppc: {
    title: 'PPC Strategy',
    description: 'Optimisez vos campagnes publicitaires grâce aux données SEO.',
    icon: <Zap size={32} />,
    benefits: [
      'Identifiez les mots-clés à fort potentiel pour vos annonces',
      'Analysez les landing pages de vos concurrents',
      'Réduisez votre CPC en ciblant des mots-clés de longue traîne',
      'Améliorez votre Quality Score grâce à une meilleure pertinence sémantique'
    ],
    tools: ['Keywords Explorer', 'PageSpeed', 'Analyse SERP']
  },
  seo: {
    title: 'SEO Strategy',
    description: 'Bâtissez une stratégie de référencement solide et durable.',
    icon: <TrendingUp size={32} />,
    benefits: [
      'Audit complet de la santé technique de votre site',
      'Planification de contenu basée sur les intentions de recherche',
      'Suivi précis de vos positions sur les moteurs de recherche',
      'Optimisation continue pour les Core Web Vitals'
    ],
    tools: ['Site Audit', 'Rank Tracker', 'Expert Audit']
  },
  content: {
    title: 'Content Marketing',
    description: 'Créez du contenu qui captive votre audience et les moteurs.',
    icon: <PenTool size={32} />,
    benefits: [
      'Trouvez des idées de sujets qui intéressent vraiment vos clients',
      'Optimisez vos articles grâce à l\'assistance IA en temps réel',
      'Analysez les performances de vos contenus existants',
      'Identifiez les opportunités de maillage interne'
    ],
    tools: ['Content Explorer', 'AI Content Helper', 'Keywords Explorer']
  },
  brand: {
    title: 'Brand Marketing',
    description: 'Protégez et développez la visibilité de votre marque.',
    icon: <Eye size={32} />,
    benefits: [
      'Surveillez les mentions de votre marque sur le web',
      'Analysez votre perception par les modèles d\'IA (LLMs)',
      'Gérez votre réputation locale sur Google Business Profile',
      'Suivez l\'évolution de votre autorité de domaine'
    ],
    tools: ['Brand Radar', 'GBP Monitor', 'Content Explorer']
  }
};

const UseCase = () => {
  const { id } = useParams();
  const data = useCaseData[id || 'seo'];

  if (!data) return <div>Use case not found</div>;

  return (
    <div className="bg-white min-h-screen pt-20 lg:pt-8 pb-20 px-4 lg:pl-72">
      <div className="max-w-5xl mx-auto">
        <div className="text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-16 h-16 rounded-3xl bg-primary-orange flex items-center justify-center text-white mb-8 shadow-xl shadow-primary-orange/20"
          >
            {data.icon}
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-text-dark mb-6 uppercase leading-none">
            {data.title.split(' ')[0]} <span className="text-primary-orange">{data.title.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl font-medium leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-8">
            <h3 className="text-2xl font-black text-text-dark uppercase tracking-tight">Bénéfices Clés</h3>
            <div className="space-y-4">
              {data.benefits.map((benefit: string, i: number) => (
                <div key={i} className="flex gap-4 p-6 bg-line-blueprint/5 rounded-3xl border border-line-blueprint/10 group hover:bg-white hover:shadow-xl transition-all duration-500">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0 mt-1">
                    <CheckCircle2 size={14} />
                  </div>
                  <p className="text-sm text-text-muted font-bold leading-relaxed group-hover:text-text-dark transition-colors">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-black text-text-dark uppercase tracking-tight">Outils Recommandés</h3>
            <div className="grid grid-cols-1 gap-4">
              {data.tools.map((tool: string, i: number) => (
                <div key={i} className="flex items-center justify-between p-6 bg-text-dark rounded-3xl text-white group cursor-pointer hover:scale-[1.02] transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-orange flex items-center justify-center">
                      <Sparkles size={18} />
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest">{tool}</span>
                  </div>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              ))}
            </div>
            
            <div className="p-8 bg-primary-orange rounded-[40px] text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <h4 className="text-xl font-black mb-2 relative z-10 uppercase tracking-tight">Prêt à commencer ?</h4>
              <p className="text-xs text-white/80 mb-6 relative z-10 font-medium">Lancez votre première analyse dès maintenant.</p>
              <button className="px-8 py-4 bg-white text-primary-orange text-[10px] font-black rounded-xl uppercase tracking-widest hover:scale-105 transition-transform relative z-10">
                Démarrer l'Analyse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseCase;
