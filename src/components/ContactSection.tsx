import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'motion/react';
import { Mail, Linkedin, Briefcase, Send } from 'lucide-react';
import { useState } from 'react';

export function ContactSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Try to send using Web3Forms if an access key is provided via Vite env var
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

      if (accessKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            to_email: 'ghlila.slma@gmail.com',
          }),
        });

        if (response.ok) {
          // Afficher le message de confirmation et réinitialiser le formulaire
          setIsSubmitted(true);
          setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
          }, 3000);
        } else {
          console.error('Web3Forms response:', await response.text());
          alert('Une erreur est survenue lors de l\'envoi. Veuillez réessayer.');
        }
      } else {
        // No access key configured: fallback to mailto (will open user's email client)
        const subject = `Contact depuis le portfolio: ${formData.name}`;
        const body = `${formData.message}\n\n---\nFrom: ${formData.name} <${formData.email}>`;
        window.location.href = `mailto:ghlila.slma@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        // give a small visual feedback
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
   <section id="contact" className="py-24 bg-gradient-to-b from-purple-50 to-purple-100 relative overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-purple-900">{t('contactTitle')}</h2>
          <p className="text-xl text-purple-600">{t('contactSubtitle')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <label htmlFor="name" className="block text-sm mb-2 text-purple-900">
                  {t('name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <label htmlFor="email" className="block text-sm mb-2 text-purple-900">
                  {t('email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <label htmlFor="message" className="block text-sm mb-2 text-purple-900">
                  {t('message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
                />
              </motion.div>

              <motion.button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <span>{isSubmitted ? 'Message envoyé !' : t('send')}</span>
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl mb-6 text-purple-900">Connectons-nous</h3>
              
              <div className="space-y-6">
                <motion.a
                  href="mailto:ghlila.slma@gmail.com"
                  className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-3 bg-purple-600 rounded-full text-white group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-purple-600">Email</div>
                    <div className="text-purple-900">ghlila.slma@gmail.com</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/salma-ghlila-b79582236"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-3 bg-blue-600 rounded-full text-white group-hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-blue-600">LinkedIn</div>
                    <div className="text-blue-900">Salma Ghlila</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.behance.net/GhlilaSlma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-3 bg-pink-600 rounded-full text-white group-hover:scale-110 transition-transform">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-pink-600">Behance</div>
                    <div className="text-pink-900">GhlilaSlma</div>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Signature */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-2xl text-purple-900 italic tracking-wide">Selma Ghlila</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}