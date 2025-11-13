import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'motion/react';
import { Pen, Camera, Music, UtensilsCrossed, Brain, Globe } from 'lucide-react';
import { useState } from 'react';

const passions = [
  {
    id: 'writing',
    icon: Pen,
    color: 'from-purple-400 to-purple-600',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800',
  },
  {
    id: 'photography',
    icon: Camera,
    color: 'from-blue-400 to-blue-600',
    image: 'https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzYyOTgwMDk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'music',
    icon: Music,
    color: 'from-pink-400 to-pink-600',
    image: 'https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBmaWxtJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzYyOTQ0MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'cooking',
    icon: UtensilsCrossed,
    color: 'from-orange-400 to-orange-600',
    image: 'https://images.unsplash.com/photo-1665088127661-83aeff6104c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwaW5ncmVkaWVudHMlMjBmb29kfGVufDF8fHx8MTc2Mjk4NDg0NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'psychology',
    icon: Brain,
    color: 'from-indigo-400 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800',
  },
  {
    id: 'languages',
    icon: Globe,
    color: 'from-teal-400 to-teal-600',
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800',
  },
];

export function AboutSection() {
  const { t } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-purple-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-purple-900">{t('aboutTitle')}</h2>
          <p className="text-xl text-purple-600">{t('aboutSubtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {passions.map((passion, index) => {
            const Icon = passion.icon;
            return (
              <motion.div
                key={passion.id}
                className="relative group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredCard(passion.id)}
                onHoverEnd={() => setHoveredCard(null)}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                  {/* Background Image */}
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      scale: hoveredCard === passion.id ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <img
                      src={passion.image}
                      alt={t(passion.id)}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${passion.color} opacity-60`} />
                  </motion.div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-6 text-white text-center">
                    <motion.div
                      className="mb-4 p-4 bg-white/20 backdrop-blur-sm rounded-full"
                      animate={{
                        rotate: hoveredCard === passion.id ? 360 : 0,
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-10 h-10" />
                    </motion.div>
                    
                    <h3 className="text-2xl mb-2">{t(passion.id)}</h3>
                    
                    <motion.p
                      className="text-sm"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: hoveredCard === passion.id ? 1 : 0.8,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {t(`${passion.id}Desc`)}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
