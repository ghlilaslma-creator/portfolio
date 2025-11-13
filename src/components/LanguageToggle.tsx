import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'motion/react';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <motion.button
      onClick={toggleLanguage}
      className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:shadow-xl transition-shadow"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="text-sm">{language === 'fr' ? '🇫🇷' : '🇬🇧'}</span>
      <span className="text-sm">{language === 'fr' ? 'Français' : 'English'}</span>
    </motion.button>
  );
}
