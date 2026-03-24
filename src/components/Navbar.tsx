import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, X, LogIn, LogOut, User as UserIcon, Sun, Moon, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { loginWithGoogle, logout } from '../firebase';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const { user, userProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const mainLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Fonctionnalités', path: '/audit' },
    { name: 'Tarifs', path: '/pricing' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-main/70 backdrop-blur-md border-b border-border-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-nexus-primary rounded-xl flex items-center justify-center shadow-lg shadow-nexus-primary/20 group-hover:scale-105 transition-transform">
              <Zap className="text-white fill-white" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-text-main leading-none">NEXUS<span className="text-nexus-primary">SXO</span></span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-text-muted uppercase">Intelligence Platform</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {mainLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-text-main ${
                  location.pathname === link.path ? 'text-text-main' : 'text-text-muted'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="h-4 w-px bg-border-main mx-2" />

            <button
              onClick={toggleTheme}
              className="p-2 text-text-muted hover:text-text-main transition-colors rounded-lg hover:bg-bg-surface"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <div className="h-4 w-px bg-border-main mx-2" />

            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="text-sm font-medium text-text-muted hover:text-text-main transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={logout}
                  className="text-text-muted hover:text-rose-500 transition-colors"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={loginWithGoogle}
                  className="text-sm font-bold text-text-muted hover:text-text-main transition-colors px-4 py-2"
                >
                  Connexion
                </button>
                <button
                  onClick={loginWithGoogle}
                  className="btn-primary text-[10px] px-5 py-2.5"
                >
                  S'inscrire
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-main p-2 hover:bg-bg-surface rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-bg-main border-b border-border-main shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {mainLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                    location.pathname === link.path ? 'bg-nexus-primary/10 text-nexus-primary' : 'text-text-main hover:bg-bg-surface'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border-main mt-4 flex items-center justify-between px-4">
                <span className="text-sm font-medium text-text-muted">Thème</span>
                <button
                  onClick={toggleTheme}
                  className="p-2 text-text-muted hover:text-text-main transition-colors rounded-lg bg-bg-surface"
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
              </div>
              <div className="pt-4 border-t border-border-main mt-4">
                {user ? (
                  <div className="space-y-2">
                    <Link
                      to="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-text-main hover:bg-bg-surface rounded-xl"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="w-full px-4 py-3 text-left text-base font-medium text-rose-500 hover:bg-bg-surface rounded-xl"
                    >
                      Déconnexion
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => { loginWithGoogle(); setIsOpen(false); }}
                      className="w-full px-4 py-3 text-left text-base font-medium text-text-main hover:bg-bg-surface rounded-xl"
                    >
                      Connexion
                    </button>
                    <button
                      onClick={() => { loginWithGoogle(); setIsOpen(false); }}
                      className="w-full btn-primary"
                    >
                      S'inscrire
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
