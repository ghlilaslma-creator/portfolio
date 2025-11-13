import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'motion/react';
import { GraduationCap, Palette, Video, Sparkles } from 'lucide-react';

const journeySteps = [
  {
    id: 'highSchool',
    icon: GraduationCap,
    year: '2018-2021',
    color: 'bg-purple-500',
  },
  {
    id: 'bachelor',
    icon: Palette,
    year: '2021-2024',
    color: 'bg-blue-500',
  },
  {
    id: 'internship',
    icon: Video,
    year: '2023',
    color: 'bg-pink-500',
  },
  {
    id: 'master',
    icon: Sparkles,
    year: '2024 - Présent',
    color: 'bg-indigo-500',
  },
];

const skills = [
  'Créativité',
  'Adaptabilité',
  'Esprit critique',
  'Curiosité',
  'Autonomie',
];

const tools = [
  'Figma',
  'Photoshop',
  'Premiere Pro',
  'AutoCAD',
  '3DS Max',
  'Miro',
  'Notion',
  'Canva',
  'SketchUp',
];

export function JourneySection() {
  const { t } = useLanguage();

  return (
    <section id="journey" className="py-24 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-purple-900">{t('journeyTitle')}</h2>
          <p className="text-xl text-purple-600">{t('journeySubtitle')}</p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-20">
          {journeySteps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.id}
                className="relative mb-12"
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className={`flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Content */}
                  <motion.div
                    className={`flex-1 p-6 bg-white rounded-2xl shadow-lg ${isEven ? 'text-right' : 'text-left'}`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-sm text-purple-600 mb-2">{step.year}</div>
                    <h3 className="text-2xl mb-3 text-purple-900">{t(step.id)}</h3>
                    <p className="text-gray-700">{t(`${step.id}Desc`)}</p>
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    className={`flex-shrink-0 w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-white shadow-lg`}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-8 h-8" />
                  </motion.div>

                  {/* Spacer */}
                  <div className="flex-1" />
                </div>

                {/* Connecting Line */}
                {index < journeySteps.length - 1 && (
                  <motion.div
                    className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-purple-300 mt-4"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Skills & Tools */}
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl mb-6 text-purple-900 text-center">{t('softSkills')}</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-md"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl mb-6 text-purple-900 text-center">{t('tools')}</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full shadow-md"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {tool}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Experience */}
        <motion.div
          className="mt-20 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl mb-8 text-purple-900 text-center">{t('experienceTitle')}</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ y: -5 }}
            >
              <h4 className="text-xl mb-2 text-purple-800">{t('artydor')}</h4>
              <p className="text-gray-700">{t('artydorDesc')}</p>
            </motion.div>

            <motion.div
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ y: -5 }}
            >
              <h4 className="text-xl mb-2 text-purple-800">{t('tutoring')}</h4>
              <p className="text-gray-700">{t('tutoringDesc')}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
