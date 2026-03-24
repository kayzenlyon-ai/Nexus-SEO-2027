import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Twitter, Linkedin, Github, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-text-dark text-white pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 md:col-span-2 space-y-10">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center group-hover:bg-primary-orange transition-colors duration-500">
                <Search className="text-text-dark w-7 h-7 transition-colors duration-500" />
              </div>
              <span className="text-4xl font-display font-bold tracking-tighter text-white">
                KAYZEN<span className="text-primary-orange serif-italic">LYON</span>
              </span>
            </Link>
            <p className="text-xl text-white/40 font-medium max-w-md leading-relaxed">
              Nexus SEO par KAYZEN LYON. L'excellence technique au service de votre visibilité digitale. 
              Propulsez votre business au sommet des résultats de recherche avec nos outils IA.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-primary-orange hover:text-text-dark transition-all duration-300">
                <Twitter size={24} />
              </a>
              <a href="#" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-primary-orange hover:text-text-dark transition-all duration-300">
                <Linkedin size={24} />
              </a>
              <a href="#" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-primary-orange hover:text-text-dark transition-all duration-300">
                <Github size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-primary-orange font-bold uppercase tracking-widest text-xs mb-10">Outils</h4>
            <ul className="space-y-6">
              <li><Link to="/audit" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Audit SEO</Link></li>
              <li><Link to="/bulk-audit" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Audit Bulk</Link></li>
              <li><Link to="/serp" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Analyse SERP</Link></li>
              <li><Link to="/serp-comparator" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Comparateur SERP</Link></li>
              <li><Link to="/writer" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Rédaction SEO</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary-orange font-bold uppercase tracking-widest text-xs mb-10">Ressources</h4>
            <ul className="space-y-6">
              <li><Link to="/api-doc" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">API Documentation</Link></li>
              <li><Link to="/llmstxt" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">llms.txt</Link></li>
              <li><Link to="/robots" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Robots.txt</Link></li>
              <li><Link to="/pricing" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-widest">Tarifs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary-orange font-bold uppercase tracking-widest text-xs mb-10">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-sm font-medium text-white/50 uppercase tracking-widest">
                <Mail size={20} className="text-primary-orange" />
                <span>contact@kayzen-lyon.fr</span>
              </li>
              <li className="flex items-center gap-4 text-sm font-medium text-white/50 uppercase tracking-widest">
                <Globe size={20} className="text-primary-orange" />
                <span>Lyon, France</span>
              </li>
              <li className="text-sm font-medium text-white/50 leading-relaxed uppercase tracking-widest">
                KAYZEN LYON<br />
                Expertise Web & SEO
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold text-white/20 uppercase tracking-[0.2em]">
          <p>© 2026 Nexus SEO by KAYZEN LYON. Tous droits réservés.</p>
          <div className="flex gap-12">
            <Link to="/terms" className="hover:text-white transition-colors">Conditions Générales</Link>
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
