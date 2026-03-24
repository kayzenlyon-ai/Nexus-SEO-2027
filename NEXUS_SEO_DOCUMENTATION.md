# NEXUS SEO - Documentation Complète du Projet

## 🌟 Vision du Produit
**NEXUS SEO** est une plateforme SaaS "All-in-One" conçue pour le marché français, fusionnant le SEO technique traditionnel avec le **GEO (Generative Engine Optimization)**. 
L'objectif est de permettre aux agences et aux professionnels du digital de dominer non seulement les résultats de recherche Google, mais aussi les réponses générées par les IA (ChatGPT, Gemini, Perplexity).

**USP :** "Dominez la recherche de demain : Ne soyez pas seulement indexé par Google, soyez cité par l'IA."

---

## 🛠 Architecture Technique
- **Frontend :** React 18, Vite, Tailwind CSS.
- **Design System :** "Dark Luxury" (Élégant, puissant, épuré).
- **Backend :** Firebase (Firestore pour la base de données, Firebase Auth pour l'authentification Google).
- **IA Engine :** Google Gemini 1.5 Pro (via `@google/genai`).
- **Animations :** `motion` (framer-motion).
- **Icons :** `lucide-react`.

---

## 📂 Structure des Fichiers Clés

### 1. Configuration Globale
- `nexus-project-manifest.json` : Manifeste stratégique du projet.
- `firebase-blueprint.json` : Schéma de données Firestore.
- `firestore.rules` : Règles de sécurité de la base de données.
- `src/index.css` : Thème Dark Luxury et styles globaux.

### 2. Services & Contextes
- `src/firebase.ts` : Initialisation Firebase et helpers d'authentification.
- `src/contexts/AuthContext.tsx` : Gestion de l'état utilisateur et profil Firestore.
- `src/services/geoService.ts` : Moteur d'analyse GEO utilisant l'IA Gemini.

### 3. Pages Principales
- `Home.tsx` : Landing page immersive.
- `Dashboard.tsx` : Tableau de bord stratégique.
- `BrandRadar.tsx` : Outil d'analyse de visibilité IA (GEO Engine).
- `Audit.tsx` : Audit technique et sémantique.

---

## 📄 Contenu des Fichiers Sources

### `src/index.css` (Thème Dark Luxury)
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  
  --color-primary-orange: #F27D26;
  --color-text-dark: #050505;
  --color-text-muted: #8E9299;
  --color-line-blueprint: #141414;
  --color-bg-dark: #050505;
  --color-bg-card: #0A0A0A;
  --color-accent-gold: #D4AF37;
}

@layer base {
  body {
    @apply bg-bg-dark text-white font-sans antialiased;
    cursor: none;
  }
}

@layer components {
  .glass-card {
    @apply bg-bg-card/50 backdrop-blur-xl border border-white/5 rounded-[40px] shadow-2xl;
  }

  .btn-primary {
    @apply bg-primary-orange text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-xl shadow-primary-orange/20 flex items-center justify-center gap-3;
  }
}
```

### `src/services/geoService.ts` (GEO Engine)
```typescript
import { GoogleGenAI, Type } from "@google/genai";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const analyzeBrandVisibility = async (brandName: string, industry: string, projectId: string) => {
  const model = "gemini-3.1-flash-lite-preview";
  const prompt = `Analyse la visibilité et la perception de la marque "${brandName}" dans l'industrie "${industry}"...`;
  // ... logique d'appel Gemini et sauvegarde Firestore
};
```

### `src/pages/BrandRadar.tsx` (Interface GEO)
Cette page permet de scanner une marque pour voir comment elle est citée par les IA. Elle utilise le `geoService` pour obtenir des scores de visibilité et des recommandations stratégiques.

---

## 🚀 Roadmap de Développement
- **Phase 1 :** Fondations & Architecture (Terminé)
- **Phase 2 :** GEO Engine & Brand Radar (En cours)
- **Phase 3 :** SEO Technical Crawler (À venir)
- **Phase 4 :** Semantic Content Helper (À venir)
- **Phase 5 :** Reporting & Agency Dashboard (À venir)

---

## 📋 Liste des Pages Créées
1.  **Home** (`/`) : Présentation de la vision NEXUS.
2.  **Dashboard** (`/dashboard`) : Vue d'ensemble des projets.
3.  **Brand Radar** (`/brand-radar`) : Analyse GEO.
4.  **Audit** (`/audit`) : Audit technique et GEO.
5.  **Crawler** (`/crawler`) : Analyse de structure.
6.  **Keywords Explorer** (`/keywords`) : Recherche sémantique.
7.  **AI Content Helper** (`/content-helper`) : Optimisation assistée par IA.
8.  **Pricing** (`/pricing`) : Offres commerciales.
9.  **API Documentation** (`/api-doc`) : Pour l'intégration agence.
10. **Terms & Privacy** (`/terms`) : Mentions légales.

---
*Document généré le 18 Mars 2026 pour NEXUS SEO.*
