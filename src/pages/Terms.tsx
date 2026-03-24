import React from 'react';
import { motion } from 'motion/react';
import { Shield, FileText, Scale, Gavel } from 'lucide-react';

const Terms = () => {
  return (
    <div className="bg-white min-h-screen pt-20 lg:pt-8 pb-20 px-4 lg:pl-72">
      <div className="max-w-4xl mx-auto">
        <div className="text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-line-blueprint/5 border border-line-blueprint/10 text-[10px] font-bold text-primary-orange mb-4 uppercase tracking-widest"
          >
            <Shield size={12} />
            <span>DOCUMENT JURIDIQUE OFFICIEL</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-text-dark mb-4 uppercase leading-none">
            CONDITIONS <span className="text-primary-orange">GÉNÉRALES.</span>
          </h1>
          <p className="text-lg text-text-muted max-w-2xl font-medium uppercase tracking-tight">
            Le présent contrat régit l'utilisation des services Nexus SEO par KAYZEN LYON.
          </p>
        </div>

        <div className="space-y-12">
          <section className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-text-dark rounded-xl flex items-center justify-center">
                <Scale className="text-white" size={20} />
              </div>
              <h2 className="text-2xl font-black text-text-dark uppercase tracking-tight">Préambule</h2>
            </div>
            <div className="prose prose-sm text-text-muted font-medium leading-relaxed space-y-4">
              <p>
                Le présent contrat est conclu entre <strong className="text-text-dark">KAYZEN LYON</strong> (le prestataire) et l’utilisateur du service (le client). 
                Ce dernier déclare ne pas agir en tant que consommateur. Le présent contrat est soumis à la loi française et en particulier 
                aux dispositions du Code civil gouvernant les contrats conclus par voie électronique.
              </p>
            </div>
          </section>

          <section className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-text-dark rounded-xl flex items-center justify-center">
                <FileText className="text-white" size={20} />
              </div>
              <h2 className="text-2xl font-black text-text-dark uppercase tracking-tight">Présentation du service</h2>
            </div>
            <div className="prose prose-sm text-text-muted font-medium leading-relaxed space-y-4">
              <p>
                La plateforme web Nexus SEO est un service d’aide à l’optimisation pour le référencement (search engine optimization ou SEO). 
                Son but est d’aider les créateurs web à optimiser leurs créations en vue d’une meilleure visibilité sur les moteurs de recherche 
                et outils apparentés.
              </p>
              <p>
                À cette fin, le service propose des outils dont la liste et les caractéristiques sont disponibles sur le site.
              </p>
            </div>
          </section>

          <section className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-text-dark rounded-xl flex items-center justify-center">
                <Gavel className="text-white" size={20} />
              </div>
              <h2 className="text-2xl font-black text-text-dark uppercase tracking-tight">Durée et Résiliation</h2>
            </div>
            <div className="prose prose-sm text-text-muted font-medium leading-relaxed space-y-6">
              <div>
                <h3 className="text-lg font-black text-text-dark mb-2 uppercase tracking-tight">Durée du contrat</h3>
                <p>Le présent contrat est conclu pour une durée indéterminée. Il est reconduit par tacite reconduction à chaque échéance de paiement (mensuelle ou annuelle).</p>
              </div>
              <div>
                <h3 className="text-lg font-black text-text-dark mb-2 uppercase tracking-tight">Résiliation du contrat</h3>
                <p>Chacune des parties est libre de mettre fin au contrat à tout moment. La résiliation prend effet à la date du prochain renouvellement sans remboursement de la période entamée.</p>
              </div>
              <div>
                <h3 className="text-lg font-black text-text-dark mb-2 uppercase tracking-tight">Clause résolutoire</h3>
                <p>Le non-respect par le client de ses obligations l’expose à une résolution unilatérale du contrat à l’initiative du prestataire, avec effet immédiat en cas de manquement grave.</p>
              </div>
            </div>
          </section>

          <section className="bg-line-blueprint/5 border border-line-blueprint/10 rounded-3xl p-8">
            <h2 className="text-2xl font-black text-text-dark uppercase tracking-tight mb-6">Responsabilités</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-primary-orange font-bold uppercase tracking-widest text-[10px]">Obligations du prestataire</h3>
                <p className="text-sm text-text-muted font-medium leading-relaxed">
                  Le prestataire s'engage à fournir un service de qualité conforme à l'état de l'art, à assurer un accès permanent (hors maintenance) 
                  et à garantir la confidentialité des données du client.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-primary-orange font-bold uppercase tracking-widest text-[10px]">Obligations du client</h3>
                <p className="text-sm text-text-muted font-medium leading-relaxed">
                  Le client s'engage à payer le prix de la prestation, à faire une utilisation raisonnable du service et à ne pas soumettre de sites 
                  compromettant la sécurité des serveurs.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-text-dark rounded-3xl p-8 md:p-12 text-white border-0">
            <h2 className="text-2xl font-black uppercase tracking-tight mb-6">Informations importantes</h2>
            <div className="space-y-4 text-white/70 font-medium leading-relaxed text-sm">
              <p>
                Le client est informé que les moteurs de recherche ne rendent pas publics leurs algorithmes. Nexus SEO est le fruit d’un travail empirique. 
                Le prestataire ne peut garantir la parfaite adéquation entre les analyses et le fonctionnement réel des moteurs.
              </p>
              <p>
                Le prestataire ne fournit pas de prestation de conseil personnalisée. Les services sont conçus pour une utilisation autonome.
              </p>
              <p>
                En cas de litige, les parties s'obligent à tenter une résolution amiable avant toute action judiciaire. La juridiction compétente est celle du lieu de résidence du prestataire.
              </p>
            </div>
          </section>
        </div>

        <div className="mt-16 text-center text-text-muted/30 font-bold text-[10px] uppercase tracking-widest">
          Dernière mise à jour : 18 Mars 2026
        </div>
      </div>
    </div>
  );
};

export default Terms;
