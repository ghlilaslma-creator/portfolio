import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    about: 'À propos',
    journey: 'Mon parcours',
    projects: 'Projets',
    contact: 'Contact',
    
    // Hero
    heroQuote: 'Laissez-vous silencieusement attirer par la force étrange de ce que vous aimez vraiment. Elle ne pourra pas vous égarer.',
    heroAuthor: '— Rumi',
    scrollDiscover: 'Découvrir mon univers',
    
    // About
    aboutTitle: 'Mon univers créatif',
    aboutSubtitle: 'Passions & Inspirations',
    writing: 'Écriture',
    writingDesc: 'Roman "À l\'ombre de tes pas"',
    photography: 'Photographie',
    photographyDesc: 'Camping, voyage, nature et quotidien',
    music: 'Musique & Cinéma',
    musicDesc: 'Playlists et clips inspirants',
    cooking: 'Cuisine & Voyage',
    cookingDesc: 'Découvertes culturelles et anecdotes',
    psychology: 'Psychologie',
    psychologyDesc: 'Langage corporel et réflexions',
    languages: 'Langues & Culture',
    languagesDesc: 'Arabe, Français C1, Anglais B1, Italien A2',
    
    // Journey
    journeyTitle: 'De la scénographie au digital',
    journeySubtitle: 'Mon évolution créative',
    highSchool: 'Lycée – Économie et gestion',
    highSchoolDesc: 'Découverte du raisonnement analytique et du marketing.',
    bachelor: 'Licence en Design d\'Espace',
    bachelorDesc: 'Spécialité Scénographie (2021–2024). Éveil artistique et exploration des émotions à travers l\'espace et la narration visuelle.',
    internship: 'Stage en post-production',
    internshipDesc: 'Immersion dans le cinéma : décoratrice, accessoiriste, lectrice de script, assistante maquilleuse et étalonneuse.',
    master: 'Master en Design Digital',
    masterDesc: '2024 – en cours, ESSTED. Approfondissement du numérique, UX/UI et intégration de l\'IA dans la création digitale.',
    
    // Skills
    skillsTitle: 'Compétences & Outils',
    softSkills: 'Soft Skills',
    tools: 'Outils maîtrisés',
    
    // Experience
    experienceTitle: 'Expériences professionnelles',
    artydor: 'ArtyDor by DTM',
    artydorDesc: 'Coordinatrice générale | Stratégie digitale et formation numérique',
    tutoring: 'Summer Business Tutoring & Networking',
    tutoringDesc: 'LaSalle Tunis | Formation en recrutement et intelligence émotionnelle',
    
    // Projects
    projectsTitle: 'Mes projets UX/UI Design',
    projectsSubtitle: 'Créations digitales',
    viewProject: 'Voir le projet',
    viewMore: 'Voir plus',
    upTaw: 'UP TAW',
    upTawDesc: 'Application de productivité pour étudiants designers',
    upTawType: 'Application Mobile',
    firon: 'Firon',
    fironDesc: 'Application santé pour la gestion de l\'anémie',
    fironType: 'Application Santé',
    duration: 'Durée',
    role: 'Rôle',
    projectType: 'Type de projet',
    concept: 'Concept',
    fullDescription: 'Description complète',
    projectImages: 'Aperçus du projet',
    technologies: 'Technologies utilisées',
    challenges: 'Défis rencontrés',
    contributions: 'Mes contributions',
    results: 'Résultats',
    backToProjects: 'Retour aux projets',
    
    // Contact
    contactTitle: 'Travaillons ensemble',
    contactSubtitle: 'Créons quelque chose d\'unique',
    name: 'Nom',
    email: 'Email',
    message: 'Message',
    send: 'Envoyer',
    signature: 'Selma Ghlila — Designer Digital Créative',
  },
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    journey: 'My Journey',
    projects: 'Projects',
    contact: 'Contact',
    
    // Hero
    heroQuote: 'Let yourself be silently drawn by the strange pull of what you really love. It will not lead you astray.',
    heroAuthor: '— Rumi',
    scrollDiscover: 'Discover my universe',
    
    // About
    aboutTitle: 'My Creative Universe',
    aboutSubtitle: 'Passions & Inspirations',
    writing: 'Writing',
    writingDesc: 'Novel "In the Shadow of Your Steps"',
    photography: 'Photography',
    photographyDesc: 'Camping, travel, nature and daily life',
    music: 'Music & Cinema',
    musicDesc: 'Inspiring playlists and clips',
    cooking: 'Cooking & Travel',
    cookingDesc: 'Cultural discoveries and anecdotes',
    psychology: 'Psychology',
    psychologyDesc: 'Body language and reflections',
    languages: 'Languages & Culture',
    languagesDesc: 'Arabic, French C1, English B1, Italian A2',
    
    // Journey
    journeyTitle: 'From Scenography to Digital',
    journeySubtitle: 'My Creative Evolution',
    highSchool: 'High School – Economics & Management',
    highSchoolDesc: 'Discovery of analytical reasoning and marketing.',
    bachelor: 'Bachelor in Space Design',
    bachelorDesc: 'Specialization in Scenography (2021–2024). Artistic awakening and exploration of emotions through space and visual storytelling.',
    internship: 'Post-production Internship',
    internshipDesc: 'Cinema immersion: interior decorator, props master, script reader, makeup assistant and colorist assistant.',
    master: 'Master in Digital Design',
    masterDesc: '2024 – ongoing, ESSTED. Deep dive into digital, UX/UI methodology and AI integration in digital creation.',
    
    // Skills
    skillsTitle: 'Skills & Tools',
    softSkills: 'Soft Skills',
    tools: 'Mastered Tools',
    
    // Experience
    experienceTitle: 'Professional Experience',
    artydor: 'ArtyDor by DTM',
    artydorDesc: 'General Coordinator | Digital strategy and digital training',
    tutoring: 'Summer Business Tutoring & Networking',
    tutoringDesc: 'LaSalle Tunis | Training in recruitment and emotional intelligence',
    
    // Projects
    projectsTitle: 'My UX/UI Design Projects',
    projectsSubtitle: 'Digital Creations',
    viewProject: 'View project',
    viewMore: 'See more',
    upTaw: 'UP TAW',
    upTawDesc: 'Productivity app for design students',
    upTawType: 'Mobile Application',
    firon: 'Firon',
    fironDesc: 'Health app for anemia management',
    fironType: 'Health Application',
    duration: 'Duration',
    role: 'Role',
    projectType: 'Project Type',
    concept: 'Concept',
    fullDescription: 'Full Description',
    projectImages: 'Project Screenshots',
    technologies: 'Technologies Used',
    challenges: 'Challenges Faced',
    contributions: 'My Contributions',
    results: 'Results',
    backToProjects: 'Back to Projects',
    
    // Contact
    contactTitle: 'Let\'s Work Together',
    contactSubtitle: 'Create something unique',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    signature: 'Selma Ghlila — Creative Digital Designer',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'en' : 'fr');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}