import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export interface SEOAuditResult {
  score: number;
  url: string;
  summary: string;
  metrics: {
    performance: number;
    seo: number;
    accessibility: number;
    bestPractices: number;
    geoScore: number; // Generative Engine Optimization score
    uxScore: number; // User Experience score
    intentMatch: number; // Search Intent Match score
    experienceScore: number; // Overall Experience score
  };
  recommendations: {
    category: string;
    title: string;
    impact: 'high' | 'medium' | 'low';
    description: string;
  }[];
  technicalDetails: {
    title: string;
    description: string;
    status: 'pass' | 'fail' | 'warning';
  }[];
  keywords: {
    term: string;
    relevance: number;
    density: number;
    opportunity: 'high' | 'medium' | 'low';
  }[];
  geoAnalysis: {
    aiFriendliness: number;
    structuredDataStatus: string;
    contentUtility: string;
    authoritySignals: string[];
  };
}

export const performSEOAudit = async (url: string, type: 'classic' | 'dynamic' = 'classic'): Promise<SEOAuditResult> => {
  const prompt = type === 'dynamic' 
    ? `Analyse l'URL suivante en profondeur : ${url}. 
       Effectue un audit SXO (Search Experience Optimization) et GEO (Generative Engine Optimization) complet. 
       Examine la structure technique, le contenu sémantique, les données structurées, les signaux d'autorité et l'expérience utilisateur (UX). 
       Détermine comment ce site est perçu par les moteurs de recherche et les IA (ChatGPT, Perplexity, Google AI Overviews).
       Évalue l'adéquation avec l'intention de recherche et la qualité de l'expérience globale.
       Retourne un rapport détaillé au format JSON.`
    : `Analyse l'URL suivante : ${url}. 
       Effectue un audit SEO technique on-page rigoureux. 
       Vérifie les balises meta, la hiérarchie des titres (Hn), l'optimisation des images, les liens internes/externes et la qualité du contenu.
       Retourne un rapport détaillé au format JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          url: { type: Type.STRING },
          summary: { type: Type.STRING },
          metrics: {
            type: Type.OBJECT,
            properties: {
              performance: { type: Type.NUMBER },
              seo: { type: Type.NUMBER },
              accessibility: { type: Type.NUMBER },
              bestPractices: { type: Type.NUMBER },
              geoScore: { type: Type.NUMBER },
              uxScore: { type: Type.NUMBER },
              intentMatch: { type: Type.NUMBER },
              experienceScore: { type: Type.NUMBER },
            },
            required: ["performance", "seo", "accessibility", "bestPractices", "geoScore", "uxScore", "intentMatch", "experienceScore"]
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                title: { type: Type.STRING },
                impact: { type: Type.STRING, enum: ["high", "medium", "low"] },
                description: { type: Type.STRING },
              },
              required: ["category", "title", "impact", "description"]
            }
          },
          technicalDetails: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["pass", "fail", "warning"] },
              },
              required: ["title", "description", "status"]
            }
          },
          keywords: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                term: { type: Type.STRING },
                relevance: { type: Type.NUMBER },
                density: { type: Type.NUMBER },
                opportunity: { type: Type.STRING, enum: ["high", "medium", "low"] },
              },
              required: ["term", "relevance", "density", "opportunity"]
            }
          },
          geoAnalysis: {
            type: Type.OBJECT,
            properties: {
              aiFriendliness: { type: Type.NUMBER },
              structuredDataStatus: { type: Type.STRING },
              contentUtility: { type: Type.STRING },
              authoritySignals: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["aiFriendliness", "structuredDataStatus", "contentUtility", "authoritySignals"]
          }
        },
        required: ["score", "url", "summary", "metrics", "recommendations", "technicalDetails", "keywords", "geoAnalysis"]
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    },
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de générer l'audit.");
  
  return JSON.parse(text) as SEOAuditResult;
};

export interface SerpAnalysis {
  query: string;
  competitors: {
    rank: number;
    url: string;
    title: string;
    snippet: string;
    strengths: string[];
  }[];
  gapAnalysis: string;
  recommendedStrategy: string;
}

export const analyzeSerp = async (query: string): Promise<SerpAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyse la SERP (Search Engine Results Page) pour la requête suivante : ${query}. 
    Identifie les 5 premiers concurrents, leurs points forts, et fournis une analyse des opportunités (gap analysis) ainsi qu'une stratégie recommandée.
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          query: { type: Type.STRING },
          competitors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                rank: { type: Type.NUMBER },
                url: { type: Type.STRING },
                title: { type: Type.STRING },
                snippet: { type: Type.STRING },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["rank", "url", "title", "snippet", "strengths"]
            }
          },
          gapAnalysis: { type: Type.STRING },
          recommendedStrategy: { type: Type.STRING },
        },
        required: ["query", "competitors", "gapAnalysis", "recommendedStrategy"]
      },
      tools: [{ googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible d'analyser la SERP.");
  return JSON.parse(text) as SerpAnalysis;
};

export interface LlmsTxtResult {
  projectName: string;
  summary: string;
  details: string;
  sections: {
    title: string;
    links: { title: string; url: string; description: string }[];
  }[];
  optionalLinks: { title: string; url: string; description: string }[];
}

export const generateLlmsTxt = async (url: string): Promise<LlmsTxtResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyse le site web à l'URL suivante : ${url} et génère un fichier llms.txt complet.
    
    Le fichier doit être optimisé pour les LLMs en 2026.
    Identifie le nom du projet, un résumé court, des détails importants, et organise les liens vers la documentation, les exemples, etc.
    Utilise les informations réelles trouvées sur le site.
    
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          projectName: { type: Type.STRING },
          summary: { type: Type.STRING },
          details: { type: Type.STRING },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                links: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      url: { type: Type.STRING },
                      description: { type: Type.STRING }
                    },
                    required: ["title", "url", "description"]
                  }
                }
              },
              required: ["title", "links"]
            }
          },
          optionalLinks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                url: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["title", "url", "description"]
            }
          }
        },
        required: ["projectName", "summary", "details", "sections", "optionalLinks"]
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de générer le fichier llms.txt.");
  return JSON.parse(text) as LlmsTxtResult;
};

export interface SerpComparisonResult {
  queries: string[];
  engines: string[];
  similarityScore: number; // 0-100
  commonDomains: string[];
  analysis: string;
  intentAnalysis: string;
  recommendation: string;
  serpData: {
    query: string;
    engine: string;
    results: { rank: number; url: string; title: string }[];
  }[];
}

export const compareSerps = async (queries: string[], engine: 'google' | 'bing' | 'both'): Promise<SerpComparisonResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Compare les SERP pour les requêtes suivantes : ${queries.join(', ')} sur ${engine === 'both' ? 'Google et Bing' : engine}.
    
    Analyse les similarités et les différences entre les résultats de recherche.
    Détermine si l'intention de recherche est la même pour ces requêtes.
    Identifie les domaines communs.
    Fournis un score de similarité (0-100).
    Donne une recommandation stratégique (ex: faut-il créer une page unique ou plusieurs pages ?).
    
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          queries: { type: Type.ARRAY, items: { type: Type.STRING } },
          engines: { type: Type.ARRAY, items: { type: Type.STRING } },
          similarityScore: { type: Type.NUMBER },
          commonDomains: { type: Type.ARRAY, items: { type: Type.STRING } },
          analysis: { type: Type.STRING },
          intentAnalysis: { type: Type.STRING },
          recommendation: { type: Type.STRING },
          serpData: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                query: { type: Type.STRING },
                engine: { type: Type.STRING },
                results: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      rank: { type: Type.NUMBER },
                      url: { type: Type.STRING },
                      title: { type: Type.STRING }
                    },
                    required: ["rank", "url", "title"]
                  }
                }
              },
              required: ["query", "engine", "results"]
            }
          }
        },
        required: ["queries", "engines", "similarityScore", "commonDomains", "analysis", "intentAnalysis", "recommendation", "serpData"]
      },
      tools: [{ googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de comparer les SERP.");
  return JSON.parse(text) as SerpComparisonResult;
};

export interface SEOContentResult {
  title: string;
  metaDescription: string;
  content: string; // HTML or Markdown
  outline: { level: number; text: string }[];
  keywordsUsed: string[];
  questionsAnswered: string[];
}

export const generateSEOContent = async (params: {
  targetQuery: string;
  type: 'page' | 'section';
  wordCount: number;
  authorStyle?: string;
  keywords?: string[];
  questions?: string[];
  customPrompt?: string;
  contextUrl?: string;
}): Promise<SEOContentResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Rédige un contenu SEO de haute qualité pour la requête : "${params.targetQuery}".
    Type : ${params.type === 'page' ? 'Page complète' : 'Section de page'}.
    Nombre de mots cible : ${params.wordCount}.
    Style d'auteur : ${params.authorStyle || 'Expert SEO pédagogique'}.
    Mots-clés à inclure : ${params.keywords?.join(', ') || 'Automatique'}.
    Questions à traiter : ${params.questions?.join(', ') || 'Automatique'}.
    Instructions additionnelles : ${params.customPrompt || 'Aucune'}.
    ${params.contextUrl ? `URL de contexte à analyser : ${params.contextUrl}` : ''}.

    Le contenu doit être optimisé pour le SEO classique (Google) et le GEO (Citations IA).
    Structure le texte avec des balises H1, H2, H3.
    Assure-toi que le contenu apporte une valeur ajoutée unique et utilise des informations réelles.
    
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          metaDescription: { type: Type.STRING },
          content: { type: Type.STRING },
          outline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                level: { type: Type.NUMBER },
                text: { type: Type.STRING }
              }
            }
          },
          keywordsUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
          questionsAnswered: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "metaDescription", "content", "outline", "keywordsUsed", "questionsAnswered"]
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de générer le contenu SEO.");
  return JSON.parse(text) as SEOContentResult;
};

export interface CrawlResult {
  siteUrl: string;
  pagesAnalyzed: number;
  errorsFound: number;
  warningsFound: number;
  pages: {
    url: string;
    status: number;
    title: string;
    seoScore: number;
    issues: string[];
  }[];
  summary: {
    brokenLinks: number;
    duplicateContent: number;
    missingMeta: number;
    slowPages: number;
  };
  globalAnalysis: string;
}

export const crawlWebsite = async (params: {
  url: string;
  depth: number;
  limit: number;
  options: {
    external: boolean;
    redirects: boolean;
    nofollow: boolean;
    files: boolean;
    queryString: boolean;
    ignoreRobots: boolean;
  };
  userAgent: string;
}): Promise<CrawlResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Effectue un audit technique approfondi pour le site : ${params.url}.
    Utilise tes capacités de recherche pour identifier les pages réelles du site.
    Analyse la structure, détecte les erreurs 404, les contenus dupliqués, les balises meta manquantes et les problèmes de performance.
    Fournis une liste détaillée des pages trouvées avec leur score SEO et leurs problèmes spécifiques.
    Fais un résumé global des erreurs trouvées.
    
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          siteUrl: { type: Type.STRING },
          pagesAnalyzed: { type: Type.NUMBER },
          errorsFound: { type: Type.NUMBER },
          warningsFound: { type: Type.NUMBER },
          pages: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                url: { type: Type.STRING },
                status: { type: Type.NUMBER },
                title: { type: Type.STRING },
                seoScore: { type: Type.NUMBER },
                issues: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["url", "status", "title", "seoScore", "issues"]
            }
          },
          summary: {
            type: Type.OBJECT,
            properties: {
              brokenLinks: { type: Type.NUMBER },
              duplicateContent: { type: Type.NUMBER },
              missingMeta: { type: Type.NUMBER },
              slowPages: { type: Type.NUMBER }
            },
            required: ["brokenLinks", "duplicateContent", "missingMeta", "slowPages"]
          },
          globalAnalysis: { type: Type.STRING }
        },
        required: ["siteUrl", "pagesAnalyzed", "errorsFound", "warningsFound", "pages", "summary", "globalAnalysis"]
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible d'effectuer le crawl.");
  return JSON.parse(text) as CrawlResult;
};

export interface KeywordAnalysisResult {
  query: string;
  intent: 'informationnelle' | 'transactionnelle' | 'navigationnelle' | 'mixte';
  context?: string;
  synonyms: string[];
  derived: string[];
  lexicalField: string[];
  intentKeywords: string[];
  longTail: string[];
  questions: string[];
}

export const generateKeywords = async (query: string, context?: string): Promise<KeywordAnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyse le mot-clé ou l'expression : "${query}".
    ${context ? `Contexte spécifié : ${context}` : ''}
    
    Fournis une analyse sémantique réelle et actuelle incluant :
    1. L'intention de recherche dominante.
    2. Des synonymes pertinents.
    3. Des mots-clés dérivés.
    4. Un champ lexical étendu (termes sémantiquement proches).
    5. Des mots-clés d'intention (ex: guide, prix, avis).
    6. Des expressions de longue traîne.
    7. Des questions liées (type People Also Ask).
    
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          query: { type: Type.STRING },
          intent: { type: Type.STRING, enum: ['informationnelle', 'transactionnelle', 'navigationnelle', 'mixte'] },
          context: { type: Type.STRING },
          synonyms: { type: Type.ARRAY, items: { type: Type.STRING } },
          derived: { type: Type.ARRAY, items: { type: Type.STRING } },
          lexicalField: { type: Type.ARRAY, items: { type: Type.STRING } },
          intentKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          longTail: { type: Type.ARRAY, items: { type: Type.STRING } },
          questions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["query", "intent", "synonyms", "derived", "lexicalField", "intentKeywords", "longTail", "questions"]
      },
      tools: [{ googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de générer les mots-clés.");
  return JSON.parse(text) as KeywordAnalysisResult;
};

export interface BulkAuditResult {
  url: string;
  status: number;
  title: string;
  h1: string;
  metaDescription: string;
  score: number;
  issues: string[];
  checks: {
    name: string;
    passed: boolean;
    message: string;
  }[];
}

export const performBulkAudit = async (urls: string[], checks: { type: string, value: string }[]): Promise<BulkAuditResult[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Effectue un audit SEO réel pour les URLs suivantes : ${urls.join(', ')}.
    Vérifications spécifiques à effectuer : ${JSON.stringify(checks)}.
    
    Pour chaque URL, analyse les données réelles :
    1. Le statut HTTP.
    2. Les balises Title, H1 et Meta Description.
    3. Un score SEO global (0-100).
    4. Une liste de problèmes majeurs.
    5. Le résultat des vérifications spécifiques.
    
    Retourne les résultats sous forme d'un tableau d'objets JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            url: { type: Type.STRING },
            status: { type: Type.NUMBER },
            title: { type: Type.STRING },
            h1: { type: Type.STRING },
            metaDescription: { type: Type.STRING },
            score: { type: Type.NUMBER },
            issues: { type: Type.ARRAY, items: { type: Type.STRING } },
            checks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  passed: { type: Type.BOOLEAN },
                  message: { type: Type.STRING }
                },
                required: ["name", "passed", "message"]
              }
            }
          },
          required: ["url", "status", "title", "h1", "metaDescription", "score", "issues", "checks"]
        }
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible d'effectuer l'audit groupé.");
  return JSON.parse(text) as BulkAuditResult[];
};

export interface SEOComparisonResult {
  url1: string;
  url2: string;
  similarityIndex: number; // 0-100
  duplicateContentRisk: 'Low' | 'Medium' | 'High';
  pages: {
    url: string;
    title: string;
    description: string;
    h1: string;
    topKeywords: { word: string; count: number; density: number }[];
    internalLinks: number;
    externalLinks: number;
    loadTime: string;
    server: string;
  }[];
  comparison: {
    titleDiff: string;
    descriptionDiff: string;
    h1Diff: string;
    keywordGaps: string[];
    aiInsights: string;
  };
}

export const compareUrls = async (url1: string, url2: string, enrichWithAI: boolean): Promise<SEOComparisonResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Compare les deux URLs suivantes pour le SEO en utilisant les données réelles :
    URL 1: ${url1}
    URL 2: ${url2}
    Enrichissement IA : ${enrichWithAI ? 'Oui' : 'Non'}
    
    Analyse les balises, les mots-clés, les liens et la performance.
    Calcule un indice de similarité et évalue le risque de duplicate content.
    Fournis des insights stratégiques basés sur le contenu réel des pages.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          url1: { type: Type.STRING },
          url2: { type: Type.STRING },
          similarityIndex: { type: Type.NUMBER },
          duplicateContentRisk: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
          pages: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                url: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                h1: { type: Type.STRING },
                topKeywords: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      word: { type: Type.STRING },
                      count: { type: Type.NUMBER },
                      density: { type: Type.NUMBER }
                    },
                    required: ["word", "count", "density"]
                  }
                },
                internalLinks: { type: Type.NUMBER },
                externalLinks: { type: Type.NUMBER },
                loadTime: { type: Type.STRING },
                server: { type: Type.STRING }
              },
              required: ["url", "title", "description", "h1", "topKeywords", "internalLinks", "externalLinks", "loadTime", "server"]
            }
          },
          comparison: {
            type: Type.OBJECT,
            properties: {
              titleDiff: { type: Type.STRING },
              descriptionDiff: { type: Type.STRING },
              h1Diff: { type: Type.STRING },
              keywordGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
              aiInsights: { type: Type.STRING }
            },
            required: ["titleDiff", "descriptionDiff", "h1Diff", "keywordGaps", "aiInsights"]
          }
        },
        required: ["url1", "url2", "similarityIndex", "duplicateContentRisk", "pages", "comparison"]
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de comparer les URLs.");
  return JSON.parse(text) as SEOComparisonResult;
};

export interface RobotsTestResult {
  url: string;
  bots: {
    name: string;
    type: 'Search Engine' | 'AI Bot' | 'SEO Tool';
    allowed: boolean;
    reason: string;
  }[];
  isIndexable: boolean;
  isAiAllowed: boolean;
  isSeoToolAllowed: boolean;
  robotsUrl: string;
}

export interface PageSpeedResult {
  url: string;
  overallScore: number;
  metrics: {
    lcp: { value: string; score: number; status: 'good' | 'needs-improvement' | 'poor' };
    fid: { value: string; score: number; status: 'good' | 'needs-improvement' | 'poor' };
    cls: { value: string; score: number; status: 'good' | 'needs-improvement' | 'poor' };
    fcp: { value: string; score: number; status: 'good' | 'needs-improvement' | 'poor' };
    tti: { value: string; score: number; status: 'good' | 'needs-improvement' | 'poor' };
    tbt: { value: string; score: number; status: 'good' | 'needs-improvement' | 'poor' };
  };
  opportunities: {
    title: string;
    description: string;
    savings: string;
  }[];
  diagnostics: {
    title: string;
    description: string;
    status: 'pass' | 'fail';
  }[];
  aiAdvice: string;
  proposedFiles: {
    robots: string;
    llms: string;
  };
}

export const performPageSpeedAnalysis = async (url: string): Promise<PageSpeedResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyse les performances PageSpeed réelles (Core Web Vitals) pour l'URL : ${url}.
    Utilise tes capacités de recherche pour trouver des données de performance réelles si disponibles.
    Fournis les métriques (LCP, FID, CLS, FCP, TTI, TBT).
    Identifie les opportunités d'optimisation concrètes.
    Donne un conseil stratégique IA (Kayzen Advice).
    Génère également une proposition de fichier robots.txt et llms.txt optimisée pour ce site.
    
    Retourne les résultats au format JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          url: { type: Type.STRING },
          overallScore: { type: Type.NUMBER },
          metrics: {
            type: Type.OBJECT,
            properties: {
              lcp: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, score: { type: Type.NUMBER }, status: { type: Type.STRING, enum: ['good', 'needs-improvement', 'poor'] } }, required: ["value", "score", "status"] },
              fid: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, score: { type: Type.NUMBER }, status: { type: Type.STRING, enum: ['good', 'needs-improvement', 'poor'] } }, required: ["value", "score", "status"] },
              cls: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, score: { type: Type.NUMBER }, status: { type: Type.STRING, enum: ['good', 'needs-improvement', 'poor'] } }, required: ["value", "score", "status"] },
              fcp: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, score: { type: Type.NUMBER }, status: { type: Type.STRING, enum: ['good', 'needs-improvement', 'poor'] } }, required: ["value", "score", "status"] },
              tti: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, score: { type: Type.NUMBER }, status: { type: Type.STRING, enum: ['good', 'needs-improvement', 'poor'] } }, required: ["value", "score", "status"] },
              tbt: { type: Type.OBJECT, properties: { value: { type: Type.STRING }, score: { type: Type.NUMBER }, status: { type: Type.STRING, enum: ['good', 'needs-improvement', 'poor'] } }, required: ["value", "score", "status"] },
            },
            required: ["lcp", "fid", "cls", "fcp", "tti", "tbt"]
          },
          opportunities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                savings: { type: Type.STRING }
              },
              required: ["title", "description", "savings"]
            }
          },
          diagnostics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                status: { type: Type.STRING, enum: ['pass', 'fail'] }
              },
              required: ["title", "description", "status"]
            }
          },
          aiAdvice: { type: Type.STRING },
          proposedFiles: {
            type: Type.OBJECT,
            properties: {
              robots: { type: Type.STRING },
              llms: { type: Type.STRING }
            },
            required: ["robots", "llms"]
          }
        },
        required: ["url", "overallScore", "metrics", "opportunities", "diagnostics", "aiAdvice", "proposedFiles"]
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible d'analyser la vitesse de page.");
  return JSON.parse(text) as PageSpeedResult;
};

export const testRobotsUrls = async (urls: string[]): Promise<RobotsTestResult[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyse l'accessibilité robots.txt réelle pour les URLs suivantes : ${urls.join(', ')}.
    Utilise tes capacités de recherche pour trouver les fichiers robots.txt réels des sites.
    
    Pour chaque URL, détermine si les robots suivants sont autorisés ou bloqués :
    - Moteurs de recherche : Googlebot, Bingbot.
    - IA Bots : GPTBot, ChatGPT-User, Google-Extended.
    - Outils SEO : AhrefsBot, SemrushBot, MJ12bot.
    
    Retourne les résultats sous forme d'un tableau d'objets JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            url: { type: Type.STRING },
            bots: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['Search Engine', 'AI Bot', 'SEO Tool'] },
                  allowed: { type: Type.BOOLEAN },
                  reason: { type: Type.STRING }
                },
                required: ["name", "type", "allowed", "reason"]
              }
            },
            isIndexable: { type: Type.BOOLEAN },
            isAiAllowed: { type: Type.BOOLEAN },
            isSeoToolAllowed: { type: Type.BOOLEAN },
            robotsUrl: { type: Type.STRING }
          },
          required: ["url", "bots", "isIndexable", "isAiAllowed", "isSeoToolAllowed", "robotsUrl"]
        }
      },
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const text = response.text;
  if (!text) throw new Error("Impossible de tester le robots.txt.");
  return JSON.parse(text) as RobotsTestResult[];
};
