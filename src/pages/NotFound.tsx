import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="py-32 px-4 text-center">
      <h1 className="text-9xl font-display font-bold text-white/10 mb-8">404</h1>
      <h2 className="text-3xl font-bold mb-6">Page Introuvable</h2>
      <p className="text-white/50 mb-12 max-w-md mx-auto">
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Link
        to="/"
        className="btn-premium px-8 py-4 rounded-full inline-flex items-center gap-2 font-bold"
      >
        <Home size={20} />
        Retour à l'accueil
      </Link>
    </div>
  );
};

export default NotFound;
