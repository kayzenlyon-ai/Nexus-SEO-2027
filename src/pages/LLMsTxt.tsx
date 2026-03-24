import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Plus, Trash2, Copy, Check, Download, Info, Zap, Search, Loader2, Globe, ArrowRight, BookOpen, Cpu, ShieldCheck } from 'lucide-react';
import { generateLlmsTxt, LlmsTxtResult } from '../services/seoService';

interface LinkItem {
  title: string;
  url: string;
  description: string;
}

interface Section {
  title: string;
  links: LinkItem[];
}

const LLMsTxt = () => {
  const [url, setUrl] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [projectName, setProjectName] = React.useState('');
  const [summary, setSummary] = React.useState('');
  const [details, setDetails] = React.useState('');
  const [sections, setSections] = React.useState<Section[]>([
    { title: 'Docs', links: [{ title: '', url: '', description: '' }] }
  ]);
  const [optionalLinks, setOptionalLinks] = React.useState<LinkItem[]>([]);
  const [copied, setCopied] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleGenerateFromUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const result = await generateLlmsTxt(url);
      setProjectName(result.projectName);
      setSummary(result.summary);
      setDetails(result.details);
      setSections(result.sections);
      setOptionalLinks(result.optionalLinks);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de la génération automatique. Vous pouvez toujours remplir le formulaire manuellement.");
    } finally {
      setIsGenerating(false);
    }
  };

  const addSection = () => {
    setSections([...sections, { title: '', links: [{ title: '', url: '', description: '' }] }]);
  };

  const removeSection = (index: number) => {
    setSections(sections.filter((_, i) => i !== index));
  };

  const updateSectionTitle = (index: number, title: string) => {
    const newSections = [...sections];
    newSections[index].title = title;
    setSections(newSections);
  };

  const addLink = (sectionIndex: number) => {
    const newSections = [...sections];
    newSections[sectionIndex].links.push({ title: '', url: '', description: '' });
    setSections(newSections);
  };

  const removeLink = (sectionIndex: number, linkIndex: number) => {
    const newSections = [...sections];
    newSections[sectionIndex].links = newSections[sectionIndex].links.filter((_, i) => i !== linkIndex);
    setSections(newSections);
  };

  const updateLink = (sectionIndex: number, linkIndex: number, field: keyof LinkItem, value: string) => {
    const newSections = [...sections];
    newSections[sectionIndex].links[linkIndex][field] = value;
    setSections(newSections);
  };

  const addOptionalLink = () => {
    setOptionalLinks([...optionalLinks, { title: '', url: '', description: '' }]);
  };

  const removeOptionalLink = (index: number) => {
    setOptionalLinks(optionalLinks.filter((_, i) => i !== index));
  };

  const updateOptionalLink = (index: number, field: keyof LinkItem, value: string) => {
    const newLinks = [...optionalLinks];
    newLinks[index][field] = value;
    setOptionalLinks(newLinks);
  };

  const generateMarkdown = () => {
    let md = `# ${projectName || 'Nom du Projet'}\n\n`;
    if (summary) md += `> ${summary}\n\n`;
    if (details) md += `${details}\n\n`;

    sections.forEach(section => {
      if (section.title) {
        md += `## ${section.title}\n\n`;
        section.links.forEach(link => {
          if (link.title && link.url) {
            md += `- [${link.title}](${link.url})${link.description ? `: ${link.description}` : ''}\n`;
          }
        });
        md += '\n';
      }
    });

    if (optionalLinks.length > 0) {
      md += `## Optional\n\n`;
      optionalLinks.forEach(link => {
        if (link.title && link.url) {
          md += `- [${link.title}](${link.url})${link.description ? `: ${link.description}` : ''}\n`;
        }
      });
      md += '\n';
    }

    return md.trim();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generateMarkdown()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'llms.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white min-h-screen py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-line-blueprint/5 border border-line-blueprint/10 text-[10px] font-bold text-text-muted mb-6 uppercase tracking-widest"
          >
            <FileText size={14} className="text-primary-orange" />
            <span>GÉNÉRATEUR DE LLMS.TXT</span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter text-text-dark mb-6 uppercase leading-none">
            OPTIMISEZ POUR LES <span className="text-primary-orange italic font-serif lowercase">llms.</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
            Générez automatiquement votre fichier /llms.txt à partir de votre URL pour aider les IA à comprendre votre site.
          </p>
        </div>

        <div className="max-w-4xl mx-auto w-full mb-20">
          <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8 md:p-10">
            <form onSubmit={handleGenerateFromUrl} className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                  <Globe className="text-text-muted/30 w-6 h-6" />
                </div>
                <input
                  type="url"
                  required
                  placeholder="https://votre-site.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-5 pl-16 pr-6 text-lg font-medium focus:outline-none focus:border-primary-orange transition-all placeholder:text-text-muted/20"
                />
              </div>
              <button
                type="submit"
                disabled={isGenerating}
                className="btn-primary px-10 py-5 text-lg group disabled:opacity-50 flex items-center justify-center"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : 'Générer'}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            {error && <p className="mt-4 text-red-500 text-sm font-bold text-center">{error}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Editor */}
          <div className="space-y-8">
            <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8 md:p-10 space-y-8">
              <h3 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tight flex items-center gap-3">
                <Plus className="text-primary-orange" size={24} />
                Éditeur de Fichier
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-4">Nom du Projet</label>
                  <input
                    type="text"
                    placeholder="Mon Super Projet"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-4 px-6 text-lg font-medium focus:outline-none focus:border-primary-orange transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-4">Résumé (Blockquote)</label>
                  <textarea
                    placeholder="Une brève description pour les LLMs..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-4 px-6 min-h-[120px] font-medium focus:outline-none focus:border-primary-orange transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-4">Détails Supplémentaires</label>
                  <textarea
                    placeholder="Notes importantes, limitations, etc."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full bg-white border border-line-blueprint/20 rounded-2xl py-4 px-6 min-h-[120px] font-medium focus:outline-none focus:border-primary-orange transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex justify-between items-center px-4">
                <h3 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tight">Sections & Liens</h3>
                <button onClick={addSection} className="flex items-center gap-2 text-primary-orange text-[10px] font-bold uppercase tracking-widest hover:opacity-80 transition-opacity">
                  <Plus size={18} /> Ajouter une Section
                </button>
              </div>

              {sections.map((section, sIndex) => (
                <div key={sIndex} className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8 space-y-6">
                  <div className="flex justify-between items-center gap-4">
                    <input
                      type="text"
                      placeholder="Titre de la section (ex: Docs, Examples)"
                      value={section.title}
                      onChange={(e) => updateSectionTitle(sIndex, e.target.value)}
                      className="flex-grow bg-white border border-line-blueprint/20 rounded-xl py-3 px-6 font-bold uppercase tracking-widest text-sm focus:outline-none focus:border-primary-orange"
                    />
                    <button onClick={() => removeSection(sIndex)} className="text-text-muted/40 hover:text-red-500 transition-colors">
                      <Trash2 size={24} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {section.links.map((link, lIndex) => (
                      <div key={lIndex} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl bg-white border border-line-blueprint/20">
                        <input
                          type="text"
                          placeholder="Titre du lien"
                          value={link.title}
                          onChange={(e) => updateLink(sIndex, lIndex, 'title', e.target.value)}
                          className="bg-transparent border-b border-line-blueprint/20 py-2 focus:outline-none focus:border-primary-orange text-sm font-bold"
                        />
                        <input
                          type="text"
                          placeholder="URL"
                          value={link.url}
                          onChange={(e) => updateLink(sIndex, lIndex, 'url', e.target.value)}
                          className="bg-transparent border-b border-line-blueprint/20 py-2 focus:outline-none focus:border-primary-orange text-sm font-mono font-bold"
                        />
                        <div className="flex gap-3">
                          <input
                            type="text"
                            placeholder="Description (optionnel)"
                            value={link.description}
                            onChange={(e) => updateLink(sIndex, lIndex, 'description', e.target.value)}
                            className="flex-grow bg-transparent border-b border-line-blueprint/20 py-2 focus:outline-none focus:border-primary-orange text-sm font-bold"
                          />
                          <button onClick={() => removeLink(sIndex, lIndex)} className="text-text-muted/40 hover:text-red-500 transition-colors">
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => addLink(sIndex)} className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-primary-orange transition-colors flex items-center gap-2">
                      <Plus size={14} /> Ajouter un lien
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div className="flex justify-between items-center px-4">
                <h3 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tight flex items-center gap-3">
                  Section Optionnelle
                  <div className="group relative">
                    <Info size={16} className="text-text-muted/40 cursor-help" />
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-4 bg-text-dark text-white text-[10px] font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-2xl">
                      Contenu secondaire qui peut être ignoré si le contexte est limité.
                    </div>
                  </div>
                </h3>
                <button onClick={addOptionalLink} className="flex items-center gap-2 text-text-muted text-[10px] font-bold uppercase tracking-widest hover:text-primary-orange transition-all">
                  <Plus size={18} /> Ajouter un lien optionnel
                </button>
              </div>

              {optionalLinks.length > 0 && (
                <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8 space-y-6">
                  {optionalLinks.map((link, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl bg-white border border-line-blueprint/20">
                      <input
                        type="text"
                        placeholder="Titre du lien"
                        value={link.title}
                        onChange={(e) => updateOptionalLink(index, 'title', e.target.value)}
                        className="bg-transparent border-b border-line-blueprint/20 py-2 focus:outline-none focus:border-primary-orange text-sm font-bold"
                      />
                      <input
                        type="text"
                        placeholder="URL"
                        value={link.url}
                        onChange={(e) => updateOptionalLink(index, 'url', e.target.value)}
                        className="bg-transparent border-b border-line-blueprint/20 py-2 focus:outline-none focus:border-primary-orange text-sm font-mono font-bold"
                      />
                      <div className="flex gap-3">
                        <input
                          type="text"
                          placeholder="Description (optionnel)"
                          value={link.description}
                          onChange={(e) => updateOptionalLink(index, 'description', e.target.value)}
                          className="flex-grow bg-transparent border-b border-line-blueprint/20 py-2 focus:outline-none focus:border-primary-orange text-sm font-bold"
                        />
                        <button onClick={() => removeOptionalLink(index)} className="text-text-muted/40 hover:text-red-500 transition-colors">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-white border border-line-blueprint/10 rounded-3xl overflow-hidden p-0 flex flex-col max-h-[80vh]">
              <div className="p-8 border-b border-line-blueprint/10 flex justify-between items-center bg-line-blueprint/5">
                <div className="flex items-center gap-3">
                  <FileText size={24} className="text-primary-orange" />
                  <span className="text-xl font-display font-bold text-text-dark uppercase tracking-tight">Aperçu llms.txt</span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleCopy}
                    className="p-3 bg-white border border-line-blueprint/20 hover:bg-primary-orange hover:text-white rounded-xl transition-all relative group"
                    title="Copier"
                  >
                    {copied ? <Check size={24} className="text-primary-orange" /> : <Copy size={24} />}
                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-text-dark text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">Copier</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className="p-3 bg-white border border-line-blueprint/20 hover:bg-primary-orange hover:text-white rounded-xl transition-all relative group"
                    title="Télécharger"
                  >
                    <Download size={24} />
                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-text-dark text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">Télécharger</span>
                  </button>
                </div>
              </div>
              <div className="p-10 overflow-y-auto font-mono text-sm leading-relaxed bg-white">
                <pre className="whitespace-pre-wrap text-text-dark font-medium">
                  {generateMarkdown()}
                </pre>
              </div>
              <div className="p-8 border-t border-line-blueprint/10 bg-line-blueprint/5">
                <div className="flex items-start gap-4">
                  <Zap size={24} className="text-primary-orange mt-1 flex-shrink-0" />
                  <p className="text-sm text-text-muted font-medium leading-relaxed">
                    Placez ce fichier à la racine de votre site (<code className="text-primary-orange">/llms.txt</code>) 
                    pour qu'il soit automatiquement détecté par les agents IA.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-32 py-32 border-t border-line-blueprint/10 mt-40">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter mb-8 text-text-dark uppercase leading-none">POURQUOI CRÉER UN <span className="text-primary-orange italic font-serif lowercase">llms.txt</span> ?</h2>
            <p className="text-xl text-text-muted font-medium leading-relaxed">
              En 2026, les LLMs ne se contentent plus de lire le web, ils l'utilisent pour agir. Le fichier <code className="text-primary-orange">llms.txt</code> est devenu le standard pour guider ces agents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-white border border-line-blueprint/10 flex items-center justify-center text-text-dark">
                <Cpu size={32} className="text-primary-orange" />
              </div>
              <h4 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tight">Économie de Contexte</h4>
              <p className="text-base text-text-muted font-medium leading-relaxed">
                Les fenêtres de contexte des LLMs sont limitées. Ce fichier fournit une version condensée et experte, évitant le bruit du HTML complexe.
              </p>
            </div>

            <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-white border border-line-blueprint/10 flex items-center justify-center text-text-dark">
                <BookOpen size={32} className="text-primary-orange" />
              </div>
              <h4 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tight">Précision Sémantique</h4>
              <p className="text-base text-text-muted font-medium leading-relaxed">
                Le format Markdown est le plus facilement compréhensible par les modèles actuels. Il permet une interprétation précise des relations entre vos documents.
              </p>
            </div>

            <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-10 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-white border border-line-blueprint/10 flex items-center justify-center text-text-dark">
                <ShieldCheck size={32} className="text-primary-orange" />
              </div>
              <h4 className="text-2xl font-display font-bold text-text-dark uppercase tracking-tight">Standard de 2026</h4>
              <p className="text-base text-text-muted font-medium leading-relaxed">
                Inspiré par Jeremy Howard, ce standard coexiste with robots.txt. Là où robots.txt gère l'accès, llms.txt gère la compréhension.
              </p>
            </div>
          </div>

          <div className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-[40px] p-12 md:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h3 className="text-4xl font-display font-bold mb-12 text-text-dark uppercase tracking-tight">Comment ça fonctionne ?</h3>
                <ul className="space-y-10">
                  <li className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-primary-orange flex items-center justify-center text-white font-bold text-xl flex-shrink-0">1</div>
                    <div>
                      <h5 className="text-xl font-display font-bold mb-2 text-text-dark uppercase tracking-tight">Analyse du Site</h5>
                      <p className="text-base text-text-muted font-medium">Notre IA scanne votre URL pour identifier les pages de documentation, les tutoriels et les exemples clés.</p>
                    </div>
                  </li>
                  <li className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-primary-orange flex items-center justify-center text-white font-bold text-xl flex-shrink-0">2</div>
                    <div>
                      <h5 className="text-xl font-display font-bold mb-2 text-text-dark uppercase tracking-tight">Structuration Markdown</h5>
                      <p className="text-base text-text-muted font-medium">Les informations sont organisées en sections (H1, Blockquote, H2) pour une lecture optimale par les agents IA.</p>
                    </div>
                  </li>
                  <li className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-primary-orange flex items-center justify-center text-white font-bold text-xl flex-shrink-0">3</div>
                    <div>
                      <h5 className="text-xl font-display font-bold mb-2 text-text-dark uppercase tracking-tight">Déploiement à la Racine</h5>
                      <p className="text-base text-text-muted font-medium">Vous téléchargez le fichier et le placez sur <code className="text-primary-orange">votre-site.com/llms.txt</code>.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-text-dark p-12 rounded-[40px] font-mono text-sm text-white/80 space-y-4 shadow-2xl">
                <div className="text-primary-orange font-bold"># Exemple de structure</div>
                <div className="font-bold"># Nom du Projet</div>
                <div className="text-white/40 font-medium">{"> Description courte pour l'IA"}</div>
                <br />
                <div className="font-medium">Notes importantes...</div>
                <br />
                <div className="text-primary-orange font-bold">## Docs</div>
                <div className="font-medium">- [Guide](url): Détails</div>
                <br />
                <div className="text-primary-orange font-bold">## Optional</div>
                <div className="font-medium">- [Référence](url)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LLMsTxt;
