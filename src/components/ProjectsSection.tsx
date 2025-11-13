import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { ProjectDetail } from './ProjectDetail';

const projectsData = [
  {
    id: 'upTaw',
    image: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800',
    color: 'from-purple-600 to-pink-600',
    images: [
      'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800',
      'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?w=800',
      'https://images.unsplash.com/photo-1758786977080-a5e60a3f843c?w=800',
      'https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?w=800',
    ],
    details: {
      concept: 'Application de productivité conçue spécifiquement pour les étudiants en design, combinant gestion de projet, organisation du temps et inspiration créative.',
      fullDescription: `UP TAW est né d'une observation simple : les étudiants en design ont des besoins uniques en matière de productivité. Contrairement aux applications classiques, UP TAW intègre une dimension visuelle et créative à chaque fonctionnalité.

L'application permet de gérer des projets complexes tout en préservant la spontanéité créative. Les utilisateurs peuvent organiser leurs tâches, suivre leur temps, collecter des inspirations et collaborer avec leurs pairs, le tout dans une interface pensée pour le design.

Le défi principal était de créer un outil puissant sans compromettre la simplicité d'utilisation. Chaque fonctionnalité a été testée avec de vrais étudiants pour garantir une expérience fluide et intuitive.`,
      duration: '3 mois',
      role: 'UX/UI Designer',
      technologies: [
        'Figma',
        'Miro',
        'Adobe XD',
        'Photoshop',
        'Illustrator',
        'Prototyping',
        'User Testing',
      ],
      challenges: [
        'Créer une interface qui inspire la créativité tout en restant fonctionnelle',
        'Équilibrer la richesse des fonctionnalités avec une courbe d\'apprentissage douce',
        'Concevoir un système de gestion du temps adapté au processus créatif non-linéaire',
        'Intégrer une bibliothèque d\'inspiration sans distraire de la productivité',
      ],
      contributions: [
        'Recherche utilisateur approfondie auprès de 30+ étudiants en design',
        'Création de personas détaillés et mapping du parcours utilisateur',
        'Conception de wireframes et prototypes interactifs',
        'Design system complet avec composants réutilisables',
        'Tests d\'utilisabilité et itérations basées sur les retours',
        'Documentation complète pour les développeurs',
      ],
      results: [
        '95% de satisfaction utilisateur lors des tests',
        'Réduction de 40% du temps de gestion de projet',
        'Interface adoptée par 3 écoles de design pilotes',
        'Prototype primé au concours d\'innovation ESSTED 2024',
      ],
    },
  },
  {
    id: 'firon',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    color: 'from-blue-600 to-teal-600',
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      'https://images.unsplash.com/photo-1762768767074-e491f1eebdfc?w=800',
      'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?w=800',
      'https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?w=800',
    ],
    details: {
      concept: 'Application santé innovante pour aider les personnes souffrant d\'anémie à gérer leur condition au quotidien, avec suivi nutritionnel et rappels médicaux.',
      fullDescription: `Firon répond à un besoin médical crucial : accompagner les personnes atteintes d'anémie dans leur parcours de soin quotidien. L'application va au-delà du simple suivi médical pour devenir un véritable compagnon de santé.

À travers des recherches approfondies auprès de patients et de professionnels de santé, j'ai identifié les points de douleur principaux : oubli des médicaments, difficulté à suivre l'alimentation, manque de compréhension des résultats sanguins.

Firon propose une approche holistique : rappels intelligents, guide nutritionnel personnalisé, visualisation des données de santé, et connexion avec les professionnels. L'empathie était au cœur de chaque décision de design.`,
      duration: '4 mois',
      role: 'UX/UI Designer, Researcher',
      technologies: [
        'Figma',
        'Notion',
        'Google Forms',
        'Maze',
        'FigJam',
        'Adobe Illustrator',
        'User Research',
      ],
      challenges: [
        'Concevoir pour un public diversifié avec différents niveaux de littératie numérique',
        'Simplifier des informations médicales complexes sans perdre en précision',
        'Créer une expérience rassurante pour des utilisateurs anxieux sur leur santé',
        'Équilibrer fonctionnalités médicales et respect de la vie privée',
      ],
      contributions: [
        'Entretiens qualitatifs avec 20 patients atteints d\'anémie',
        'Collaboration avec 5 médecins hématologues pour valider les fonctionnalités',
        'Création d\'un système de design accessible (WCAG 2.1 AA)',
        'Prototypage et tests d\'utilisabilité sur 3 itérations',
        'Design de 40+ écrans et flows d\'interaction',
        'Guide nutritionnel illustré avec 100+ aliments',
      ],
      results: [
        'Amélioration de 60% de l\'observance médicamenteuse en test',
        'Validation clinique par 3 établissements de santé',
        'Score SUS (System Usability Scale) de 82/100',
        'Reconnaissance au Health Design Challenge 2024',
      ],
    },
  },
];

export function ProjectsSection() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

  const handleProjectClick = (project: typeof projectsData[0]) => {
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" className="py-24 bg-gradient-to-b from-white to-purple-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-4 text-purple-900">{t('projectsTitle')}</h2>
            <p className="text-xl text-purple-600">{t('projectsSubtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projectsData.map((project, index) => (
              <motion.div
                key={project.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                  {/* Background Image */}
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <img
                      src={project.image}
                      alt={t(project.id)}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-70 group-hover:opacity-80 transition-opacity`} />
                  </motion.div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-end p-8 text-white">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h3 className="text-3xl mb-2">{t(project.id)}</h3>
                      <p className="text-lg mb-4 opacity-90">{t(`${project.id}Desc`)}</p>
                      
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectClick(project);
                        }}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-purple-900 rounded-full hover:bg-purple-50 transition-colors shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>{t('viewMore')}</span>
                        <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetail project={selectedProject} onClose={handleCloseDetail} />
      )}
    </>
  );
}
