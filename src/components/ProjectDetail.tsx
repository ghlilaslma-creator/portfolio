import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Lightbulb, Target, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ProjectDetailProps {
  project: {
    id: string;
    images: string[];
    color: string;
    details: {
      concept: string;
      fullDescription: string;
      duration: string;
      role: string;
      technologies: string[];
      contributions: string[];
      results: string[];
      challenges: string[];
    };
  } | null;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const { t } = useLanguage();

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-purple-100">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl text-purple-900">{t(project.id)}</h1>
            <motion.button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-purple-100 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6 text-purple-900" />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 py-12 max-w-6xl">
          {/* Hero Image */}
          <motion.div
            className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden mb-12 shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={project.images[0]}
              alt={t(project.id)}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-40`} />
          </motion.div>

          {/* Project Info Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-purple-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-6 h-6 text-purple-600" />
                <h3 className="text-purple-900">{t('duration')}</h3>
              </div>
              <p className="text-purple-700">{project.details.duration}</p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-6 h-6 text-blue-600" />
                <h3 className="text-blue-900">{t('role')}</h3>
              </div>
              <p className="text-blue-700">{project.details.role}</p>
            </div>

            <div className="bg-pink-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Target className="w-6 h-6 text-pink-600" />
                <h3 className="text-pink-900">{t('projectType')}</h3>
              </div>
              <p className="text-pink-700">{t(`${project.id}Type`)}</p>
            </div>
          </motion.div>

          {/* Concept */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-purple-600" />
              <h2 className="text-3xl text-purple-900">{t('concept')}</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">{project.details.concept}</p>
          </motion.section>

          {/* Full Description */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl text-purple-900 mb-6">{t('fullDescription')}</h2>
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {project.details.fullDescription}
            </p>
          </motion.section>

          {/* Additional Images */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl text-purple-900 mb-6">{t('projectImages')}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.images.slice(1).map((image, index) => (
                <motion.div
                  key={index}
                  className="rounded-2xl overflow-hidden shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={image}
                    alt={`${t(project.id)} - ${index + 2}`}
                    className="w-full h-64 object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Technologies */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-3xl text-purple-900 mb-6">{t('technologies')}</h2>
            <div className="flex flex-wrap gap-3">
              {project.details.technologies.map((tech, index) => (
                <motion.span
                  key={index}
                  className="px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-900 rounded-full shadow-md"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.section>

          {/* Challenges */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className="text-3xl text-purple-900 mb-6">{t('challenges')}</h2>
            <div className="space-y-4">
              {project.details.challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-orange-50 rounded-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <span className="text-2xl">⚡</span>
                  <p className="text-gray-700 flex-1">{challenge}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contributions */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <h2 className="text-3xl text-purple-900 mb-6">{t('contributions')}</h2>
            <div className="space-y-4">
              {project.details.contributions.map((contribution, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-blue-50 rounded-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                >
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 flex-1">{contribution}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Results */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h2 className="text-3xl text-purple-900 mb-6">{t('results')}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.details.results.map((result, index) => (
                <motion.div
                  key={index}
                  className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">🎯</span>
                    <p className="text-gray-700 flex-1">{result}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Close Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <motion.button
              onClick={onClose}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('backToProjects')}
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
