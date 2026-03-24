import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  List, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Search, 
  Loader2, 
  ArrowRight, 
  ShieldCheck, 
  Link as LinkIcon, 
  Type as TypeIcon,
  Activity,
  Download,
  Copy
} from 'lucide-react';
import { performBulkAudit, BulkAuditResult } from '../services/seoService';
import ToolInfo from '../components/ToolInfo';

interface Check {
  id: string;
  type: 'backlink' | 'keyword_presence' | 'keyword_absence' | 'health';
  value: string;
}

const BulkAudit = () => {
  const [urlsText, setUrlsText] = React.useState('');
  const [checks, setChecks] = React.useState<Check[]>([]);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [results, setResults] = React.useState<BulkAuditResult[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const addCheck = (type: Check['type']) => {
    const newCheck: Check = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: ''
    };
    setChecks([...checks, newCheck]);
  };

  const removeCheck = (id: string) => {
    setChecks(checks.filter(c => c.id !== id));
  };

  const updateCheck = (id: string, value: string) => {
    setChecks(checks.map(c => c.id === id ? { ...c, value } : c));
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const urls = urlsText.split('\n').map(u => u.trim()).filter(u => u.length > 0);
    
    if (urls.length === 0) {
      setError("Veuillez entrer au moins une URL.");
      return;
    }

    if (urls.length > 20) {
      setError("La limite est de 20 URLs par analyse (offre standard).");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const data = await performBulkAudit(urls, checks.map(c => ({ type: c.type, value: c.value })));
      setResults(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse groupée.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = () => {
    if (!results) return;
    const text = results.map(r => `${r.url} - Score: ${r.score}% - Status: ${r.status}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportCSV = () => {
    if (!results) return;
    const headers = "URL,Status,Title,Score,Issues\n";
    const rows = results.map(r => `"${r.url}",${r.status},"${r.title}",${r.score},"${r.issues.join('; ')}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "bulk-audit-results.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <ToolInfo 
          title="l'Audit Bulk"
          description="L'Audit Bulk permet d'analyser massivement plusieurs URLs simultanément. C'est l'outil idéal pour les audits de sites e-commerce ou les migrations complexes où chaque page doit être vérifiée."
          benefit="Vous gagnez un temps précieux en automatisant la vérification de centaines de pages, vous permettant de vous concentrer sur la stratégie globale plutôt que sur des tâches répétitives."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nexus-accent/10 border border-nexus-accent/20 text-nexus-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm"
        >
          <List size={14} />
          <span>Analyses Groupées</span>
        </motion.div>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-text-main mb-8 leading-[0.85] uppercase">
          Auditez vos pages <br />
          <span className="text-nexus-accent">en masse.</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
          Gagnez du temps en analysant des dizaines d'URLs simultanément avec des vérifications personnalisées via l'intelligence Nexus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Config Panel */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card p-8 md:p-10"
          >
            <form onSubmit={handleAnalyze} className="space-y-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-6 flex items-center gap-3">
                  <List size={18} className="text-nexus-accent" />
                  Liste des URLs (une par ligne)
                </label>
                <textarea
                  required
                  rows={8}
                  placeholder="https://exemple.com&#10;https://exemple.com/page-1&#10;https://exemple.com/page-2"
                  value={urlsText}
                  onChange={(e) => setUrlsText(e.target.value)}
                  className="w-full bg-bg-main border border-border-main rounded-2xl p-8 text-sm font-bold focus:outline-none focus:border-nexus-accent transition-all font-mono text-text-main shadow-inner"
                />
                <p className="mt-4 text-[10px] text-text-muted uppercase font-black tracking-widest">
                  {urlsText.split('\n').filter(u => u.trim()).length} / 20 URLs
                </p>
              </div>

              <div className="space-y-6">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-text-muted flex items-center gap-3">
                  <ShieldCheck size={18} className="text-nexus-accent" />
                  Vérifications spécifiques
                </label>
                
                <div className="flex flex-wrap gap-3">
                  {[
                    { type: 'backlink', label: 'Backlink', icon: <Plus size={14} /> },
                    { type: 'keyword_presence', label: 'Présence Mot-clé', icon: <Plus size={14} /> },
                    { type: 'keyword_absence', label: 'Absence Mot-clé', icon: <Plus size={14} /> },
                    { type: 'health', label: 'Santé Technique', icon: <Plus size={14} /> }
                  ].map((btn) => (
                    <button 
                      key={btn.type}
                      type="button" 
                      onClick={() => addCheck(btn.type as Check['type'])} 
                      className="px-4 py-2 rounded-full bg-bg-main border border-border-main text-[10px] font-black uppercase tracking-widest hover:bg-nexus-accent hover:border-nexus-accent hover:text-white transition-all flex items-center gap-2 text-text-main shadow-sm"
                    >
                      {btn.icon} {btn.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  {checks.map((check) => (
                    <div key={check.id} className="flex items-center gap-4 p-5 rounded-2xl bg-bg-main border border-border-main shadow-inner">
                      <div className="flex-shrink-0">
                        {check.type === 'backlink' && <LinkIcon size={20} className="text-nexus-accent" />}
                        {check.type === 'keyword_presence' && <TypeIcon size={20} className="text-nexus-accent" />}
                        {check.type === 'keyword_absence' && <TypeIcon size={20} className="text-nexus-accent" />}
                        {check.type === 'health' && <Activity size={20} className="text-nexus-accent" />}
                      </div>
                      <div className="flex-grow">
                        <input
                          type="text"
                          placeholder={
                            check.type === 'backlink' ? "URL du backlink..." :
                            check.type === 'health' ? "Paramètre (ex: speed, mobile)..." :
                            "Mot-clé ou expression..."
                          }
                          value={check.value}
                          onChange={(e) => updateCheck(check.id, e.target.value)}
                          className="w-full bg-transparent border-none text-sm font-bold focus:ring-0 p-0 placeholder:text-text-muted/40 text-text-main"
                        />
                      </div>
                      <button type="button" onClick={() => removeCheck(check.id)} className="text-text-muted/40 hover:text-nexus-danger transition-colors">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className="btn-primary w-full py-6 text-xl group disabled:opacity-50 uppercase tracking-[0.2em] flex items-center justify-center gap-3"
              >
                {isAnalyzing ? <Loader2 className="animate-spin" size={24} /> : <Search size={24} />}
                Vérifier les URLs
                <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-nexus-danger text-[10px] font-black text-center uppercase tracking-widest"
                >
                  {error}
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center py-20 premium-card bg-bg-surface/50"
              >
                <div className="relative w-24 h-24 mb-10">
                  <div className="absolute inset-0 bg-nexus-accent/20 blur-2xl rounded-full animate-pulse" />
                  <div className="w-full h-full rounded-full border-8 border-border-main/20 border-t-nexus-accent animate-spin relative z-10" />
                </div>
                <h3 className="text-3xl font-black mb-4 text-text-main uppercase tracking-tighter">Analyse groupée...</h3>
                <p className="text-text-muted font-bold uppercase tracking-widest text-[10px] text-center max-w-sm px-6 leading-relaxed">
                  Nous auditons chaque page et effectuons vos vérifications personnalisées.
                </p>
              </motion.div>
            ) : results ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black text-text-main uppercase tracking-tight">Rapport d'analyse ({results.length} pages)</h3>
                  <div className="flex gap-3">
                    <button onClick={handleCopy} className="p-3 bg-bg-surface border border-border-main hover:bg-nexus-accent hover:text-white rounded-xl transition-all relative group shadow-sm">
                      {copied ? <CheckCircle2 size={24} className="text-nexus-success" /> : <Copy size={24} className="text-text-muted/40" />}
                      <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-text-main text-white text-[10px] font-black rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-xl uppercase tracking-widest">Copier</span>
                    </button>
                    <button onClick={handleExportCSV} className="p-3 bg-bg-surface border border-border-main hover:bg-nexus-accent hover:text-white rounded-xl transition-all text-text-muted/40 relative group shadow-sm">
                      <Download size={24} />
                      <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-text-main text-white text-[10px] font-black rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-xl uppercase tracking-widest">Exporter</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {results.map((res, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="premium-card p-8 hover:border-nexus-accent transition-all group"
                    >
                      <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`w-3 h-3 rounded-full ${res.status === 200 ? 'bg-nexus-success shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'bg-nexus-danger shadow-[0_0_10px_rgba(239,68,68,0.4)]'}`} />
                            <h4 className="text-xl font-black text-text-main truncate uppercase tracking-tight">{res.title || 'Sans titre'}</h4>
                          </div>
                          <p className="text-[10px] font-black text-text-muted truncate flex items-center gap-2 uppercase tracking-widest">
                            {res.url}
                            <ExternalLink size={12} className="text-nexus-accent" />
                          </p>
                        </div>
                        <div className="flex items-center gap-6 flex-shrink-0">
                          <div className="text-right">
                            <div className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-2">Score SEO</div>
                            <div className={`text-4xl font-black tracking-tighter ${res.score > 80 ? 'text-nexus-success' : res.score > 50 ? 'text-nexus-accent' : 'text-nexus-danger'}`}>
                              {res.score}%
                            </div>
                          </div>
                        </div>
                      </div>

                      {res.checks.length > 0 && (
                        <div className="flex flex-wrap gap-3 mb-6">
                          {res.checks.map((check, cIdx) => (
                            <div key={cIdx} className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 ${check.passed ? 'bg-nexus-success/10 border-nexus-success/20 text-nexus-success' : 'bg-nexus-danger/10 border-nexus-danger/20 text-nexus-danger'}`}>
                              {check.passed ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                              {check.name}
                            </div>
                          ))}
                        </div>
                      )}

                      {res.issues.length > 0 && (
                        <div className="space-y-2 p-6 bg-bg-main rounded-2xl border border-border-main shadow-inner">
                          {res.issues.map((issue, iIdx) => (
                            <div key={iIdx} className="flex items-start gap-3 text-sm font-bold text-text-muted">
                              <AlertCircle size={16} className="mt-0.5 text-nexus-danger flex-shrink-0" />
                              <span className="leading-relaxed">{issue}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-20 premium-card bg-bg-surface/50 opacity-40">
                <List size={120} className="mb-10 text-text-muted/20" />
                <p className="text-3xl font-black uppercase tracking-tighter text-center max-w-md px-6 text-text-main leading-tight">Configurez votre analyse groupée pour voir les résultats.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Features Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-40">
        {[
          { icon: <LinkIcon size={32} />, title: "Backlinks", desc: "Vérifiez instantanément la présence de vos liens retours sur une liste de domaines partenaires." },
          { icon: <TypeIcon size={32} />, title: "Mots-clés", desc: "Assurez-vous que vos expressions cibles sont présentes (ou absentes) sur l'ensemble de vos pages." },
          { icon: <Activity size={32} />, title: "Santé Technique", desc: "Vérifiez les codes de statut HTTP, la vitesse et la compatibilité mobile en un clin d'oeil." },
          { icon: <ShieldCheck size={32} />, title: "Audit Groupé", desc: "Analysez les balises Title, Meta et H1 de dizaines de pages pour identifier les doublons ou oublis." }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="premium-card p-10 space-y-6 hover:shadow-md transition-all group"
          >
            <div className="w-16 h-16 rounded-2xl bg-bg-main flex items-center justify-center text-nexus-accent border border-border-main shadow-inner group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h4 className="text-2xl font-black text-text-main uppercase tracking-tight">{feature.title}</h4>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BulkAudit;
