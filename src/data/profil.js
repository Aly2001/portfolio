// ─────────────────────────────────────────────────────────────
// SOURCE UNIQUE DU CONTENU
// Tout le texte du site vient d'ici, et l'assistant lit le même fichier
// (via « npm run fiches »). Une information se change UNE fois, ici.
// ─────────────────────────────────────────────────────────────

export const profil = {
  nom: 'Aly Keita',
  titre: 'Data Scientist & Développeur IA',
  accroche: "Des vraies données jusqu'aux utilisateurs.",
  presentation:
    "data scientist et développeur IA, en Master 2 Ingénierie des Systèmes Complexes à l'EILCO (Calais). Je collecte, nettoie et modélise les données, puis j'en fais des outils que les gens utilisent vraiment.",
  disponible: true, // affiche « Ouvert aux opportunités »
  mobilite: 'partout en France',
  ville: 'Calais',
  specialite: 'Data et IA générative',
  email: 'alykeita295@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aly-keita-306703340/',
  github: 'https://github.com/Aly2001',
  site: 'https://alykeita.com',
  // Liens que l'assistant peut donner. null = pas encore renseigné : l'assistant n'en parle pas.
  youtube: 'https://www.youtube.com/@alykeitam',
  tiktok: null,

  // CV PUBLIC (sans numéro de téléphone), dans /public. null = boutons CV masqués.
  cvUrl: '/cv-aly-keita.pdf',
}

// Ce qu'Aly recherche : lu SEULEMENT par l'assistant (le site reste volontairement
// général, sans dates). À tenir aligné avec les CV : c'est ici qu'on le met à jour.
export const recherche = {
  type: 'stage de fin d\'études de 6 mois',
  postes: ['Data Scientist', 'Data Analyst'],
  domaines: 'data science, data analyse, machine learning et IA générative',
  debut: 'début février 2027',
  mobilite: 'France entière',
  // Écrite par Aly : l'assistant ne dit sur sa motivation QUE cette phrase.
  motivation:
    "Il est très motivé par un stage où il pourra appliquer l'analyse de données et le machine learning à des problèmes concrets d'entreprise.",
}

// Certificats : affichés dans la section « Certificats » ET connus de l'assistant.
// Pour en ajouter un : mettre le PDF (et une image d'aperçu) dans public/certificats/,
// puis ajouter une ligne ici (et sa traduction dans en.js).
export const certificats = [
  {
    id: 'power-bi',
    titre: 'Power BI',
    organisme: 'Santander Open Academy',
    details: '8 heures · 2 modules',
    date: 'novembre 2026',
    dateComplete: '12 novembre 2026',
    fichier: '/certificats/power-bi-santander-open-academy.pdf',
    apercu: { image: '/certificats/power-bi.webp', largeur: 959, hauteur: 600 },
  },
]

// Centres d'intérêt (assistant seulement).
export const interets = ["Vulgarisation de l'IA : vidéos TikTok et chaîne YouTube « Après l'Humain »"]

// L'assistant du portfolio, tel qu'il se présente quand on l'interroge sur lui-même
// (assistant seulement). « presentation » = la réponse courte, validée par Aly, donnée par défaut ;
// « technique » = les détails, donnés SEULEMENT si on les demande. Que des faits vérifiables.
export const assistant = {
  presentation:
    "Je suis l'assistant IA de ce portfolio, conçu et développé par Aly Keita. Je réponds uniquement à partir des informations sur son parcours, ses compétences et ses projets, et chaque réponse est vérifiée avant d'être affichée. Si vous souhaitez connaître les détails techniques de ma conception, n'hésitez pas à me le demander.",
  technique:
    "c'est un RAG (génération augmentée par récupération) : les informations sur Aly sont rangées en fiches, un modèle Gemini rédige la réponse à partir des fiches les plus proches de la question, puis le code vérifie la réponse (liens inventés et numéros de téléphone bloqués, nombre de questions limité). L'ensemble est une API en Python (FastAPI) sur Google Cloud Run, appelée par le site en React",
  limites:
    "il ne connaît que le parcours, les compétences et les projets d'Aly, traite chaque question séparément et ne peut pas vérifier l'identité de la personne qui lui écrit",
}

// Sa façon de travailler (assistant seulement), tirée de ses projets.
export const methode = [
  "partir d'un problème concret et réel",
  'collecter les données et les nettoyer avant toute analyse',
  'explorer avant de conclure : ne jamais croire le premier graphique',
  "évaluer les modèles sur des données qu'ils n'ont jamais vues",
  "livrer un outil réellement utilisé (site, API, application), déployé dans le cloud",
  "faire vérifier par le code ce qu'une IA produit, et automatiser les tests",
]

// Chiffres de Quai Nord, à UN seul endroit (ils grandissent chaque nuit).
export const quaiNord = {
  passages: '775 550',
}

// États possibles d'un projet : 'en-ligne', 'en-cours', 'termine'
export const ETATS = {
  'en-ligne': 'En ligne',
  'en-cours': 'En cours',
  termine: 'Terminé',
}

const GH = 'https://github.com/Aly2001/'

export const projets = [
  {
    id: 'quai-nord',
    phare: true,
    etat: 'en-ligne',
    titre: 'Quai Nord',
    contexte: 'Projet personnel · 2026',
    resume: "Prévoir le risque de retard d'un TER des Hauts-de-France avant de partir.",
    texte: `Les retards SNCF sont collectés toutes les 5 minutes, croisés avec les horaires et la météo : ${quaiNord.passages} passages analysés. Nora, une assistante IA, guide ensuite vers le bus, le tram ou le métro, et le code vérifie chacune de ses réponses.`,
    chaine: ['Collecte', 'Nettoyage', 'Modèle', 'Site', 'Nora'],
    chaineActive: 'Modèle',
    visuel: { image: '/projets/quai-nord-carte.webp', alt: 'Carte des retards TER de Quai Nord', largeur: 900, hauteur: 1315 },
    site: 'https://quai-nord.web.app',
    code: GH + 'quai-nord',
    outils: ['Python', 'Pandas', 'SQLite', 'FastAPI', 'React', 'Vite', 'Docker', 'Google Cloud', 'Firebase', 'Gemini', 'Vitest', 'Pytest'],
    // Lu seulement par l'assistant : la démarche détaillée.
    etapes: [
      { titre: 'Le problème', texte: "Les applications disent si un train EST en retard, jamais s'il RISQUE de l'être, la veille, pour choisir le bon." },
      { titre: 'Les données', texte: `Les retards en temps réel de la SNCF, collectés toutes les 5 minutes sur une VM Google Cloud, plus les horaires et la météo : ${quaiNord.passages} passages analysés.` },
      { titre: 'La méthode', texte: 'Nettoyage (TER seulement, prévisions écartées), facteurs du retard, lissage bayésien, puis un modèle évalué sur des semaines jamais vues.' },
      { titre: 'Le résultat', texte: 'Un site en ligne, indexé par Google, et Nora, une IA dont le code vérifie chaque réponse. Le modèle de prédiction arrive mi-novembre.' },
      { titre: "Ce que j'ai appris", texte: "Ne jamais croire le premier graphique ; une IA peut inventer, le code doit vérifier." },
    ],
    complement:
      "Nora est l'assistante IA de Quai Nord (Gemini, API FastAPI). Elle aide à prendre le bus, le tram ou le métro depuis la gare dans 6 villes. Son code vérifie chaque réponse : les adresses et les lignes inventées sont bloquées, et des quotas protègent le service.",
  },
  {
        id: 'iot',
    etat: 'termine',
    titre: 'Maintenance prédictive IoT',
    contexte: 'EILCO · Projet en binôme · 2026',
    texte: "Un capteur ESP32 écoute les vibrations d'une machine ; quand un choc anormal est repéré, une alerte arrive sur Telegram. Ma partie : le tableau de bord temps réel et le bot Telegram d'alertes.",
    visuel: { image: '/projets/maintenance-tableau-de-bord.webp', alt: 'Tableau de bord temps réel des vibrations de la machine', largeur: 1000, hauteur: 469 },
    code: GH + 'maintenance-predictive',
    outils: ['ESP32', 'Next.js', 'Firebase', 'Vercel', 'Telegram'],
  },
  {
    id: 'agent-rag',
    etat: 'termine',
    titre: 'Agent LLM + RAG pour un hôtel',
    contexte: 'Projet personnel · 2026',
    texte: "Un agent qui répond aux clients en cherchant la réponse dans les documents de l'établissement.",
    visuel: {
      schema: [['Question', 'du client'], ['Recherche', 'documents'], ['LLM', 'rédige'], ['Réponse', 'sourcée']],
      alt: 'Schéma : question, recherche, LLM, réponse',
    },
    code: null,
    outils: ['LLM', 'RAG', 'Python'],
  },
  {
    id: 'avis-amazon',
    etat: 'termine',
    titre: 'Réputation client par le NLP',
    contexte: 'Projet personnel · 2025',
    texte: "568 454 avis Amazon analysés : sentiment (93,5 % d'exactitude), 5 sujets d'insatisfaction et évolution mensuelle.",
    visuel: { image: '/projets/avis-notes.webp', alt: 'Répartition des notes de 568 454 avis Amazon', largeur: 1000, hauteur: 565 },
    code: GH + 'avis-clients-projet',
    outils: ['NLP', 'TF-IDF', 'Régression logistique', 'LDA', 'Pandas'],
  },
  {
    id: 'attrition',
    etat: 'termine',
    titre: 'Attrition RH',
    contexte: 'Projet personnel · 2026',
    texte: "Prédire le départ d'un employé (1 470 salariés) : régression logistique et Random Forest, évalués sur le rappel. Ceux qui font des heures supplémentaires partent environ trois fois plus.",
    visuel: { image: '/projets/rh-heures-sup.webp', alt: 'Départs selon les heures supplémentaires', largeur: 571, hauteur: 432 },
    code: GH + 'hr-attrition-prediction',
    outils: ['Scikit-learn', 'Pandas', 'Régression logistique', 'Random Forest'],
  },
  {
    id: 'prix-maisons',
    etat: 'termine',
    titre: 'Prix des maisons',
    contexte: 'Projet personnel · 2026',
    texte: 'Prédire le prix de vente d’une maison : Ridge optimisé par GridSearchCV, R² de 0,89 sur le jeu de test.',
    visuel: { image: '/projets/maison-reel-predit.webp', alt: 'Prix réel contre prix prédit par le modèle Ridge', largeur: 722, hauteur: 700 },
    code: GH + 'prediction_prix_de_maison',
    outils: ['Scikit-learn', 'Ridge / Lasso', 'GridSearchCV'],
  },
  {
    id: 'rdv-medicaux',
    etat: 'termine',
    titre: 'Rendez-vous médicaux',
    contexte: 'Fin de Licence · 2024 – 2025',
    texte: 'Une application web : authentification, calendrier et dossiers patients.',
    visuel: { image: '/projets/rdv-connexion.webp', alt: "Page de connexion de l'application de rendez-vous", largeur: 1000, hauteur: 625 },
    code: GH + 'Aly-Keita',
    outils: ['Django', 'SQLite', 'JavaScript'],
  },
]

// Du plus récent au plus ancien. Chaque étape indique sa ville ET son pays.
// « points » = détails mis en avant (le stage) ; « enCours » = étape actuelle.
export const parcours = [
  { id: 'calais', annee: '2025 – 2027', titre: 'Master 2 Ingénierie des Systèmes Complexes',
    etablissement: 'EILCO', ville: 'Calais', pays: 'France', enCours: true },
  {
    id: 'bank-al-maghreb',
    annee: 'Été 2024',
    titre: 'Stagiaire Data Scientist',
    etablissement: 'Bank Al-Maghreb',
    ville: 'Meknès',
    pays: 'Maroc',
    points: [
      'Le nettoyage et la préparation de données en Python',
      "L'analyse des données en SQL et Python, avec l'automatisation de leurs mises à jour",
      "Des tableaux de bord Power BI pour l'aide à la décision",
    ],
  },
  { id: 'meknes', annee: '2022 – 2024', titre: 'Licence Mathématiques-Informatique',
    etablissement: 'Faculté des Sciences Moulay Ismail', ville: 'Meknès', pays: 'Maroc' },
  { id: 'kenieba', annee: '2021', titre: 'Baccalauréat scientifique',
    etablissement: 'Lycée LKBA', ville: 'Kéniéba', pays: 'Mali' },
]

// Une seule façon d'écrire un lieu, partout (site et assistant) : « EILCO, Calais (France) ».
export const lieu = (e) => `${e.etablissement}, ${e.ville}\u00a0(${e.pays})` // la ville et son pays ne se séparent jamais

export const langues = ['Français courant (C2)', 'Anglais intermédiaire (B2)', 'Bambara (langue maternelle)']

export const competences = [
  { id: 'data', domaine: 'Data et machine learning', outils: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow (deep learning)', 'PySpark', 'Hadoop', 'SQL'] },
  { id: 'analyse', domaine: 'Analyse et BI', outils: ['SQL', 'Power BI', 'Excel', 'Statistiques descriptives', 'Visualisation de données'] },
  { id: 'ia', domaine: 'IA générative', outils: ['LLM', 'RAG', 'NLP', 'Gemini'] },
  { id: 'dev', domaine: 'Développement', outils: ['React', 'Node.js', 'FastAPI', 'Django', 'Flask', 'Java / Spring', 'C / C++', 'Tests', 'Git'] },
  { id: 'bd', domaine: 'Bases de données', outils: ['Oracle', 'MySQL', 'MongoDB', 'Firebase'] },
  { id: 'cloud', domaine: 'Cloud et visualisation', outils: ['Google Cloud', 'Firebase', 'Docker', 'Power BI', 'Matplotlib', 'Seaborn'] },
]
