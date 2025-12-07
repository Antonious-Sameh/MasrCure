import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import PageTransition from '@/components/PageTransition';
import Contact from '@/components/Contact';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ServicePageLayout = ({ title, icon: Icon, children }) => {
  const { t, language } = useLanguage();

  const handleWhatsAppInquiry = () => {
    const serviceName = language === 'ar' ? title.ar : title.en;
    const message = `السلام عليكم،\nأنا مهتم بخدمة "${serviceName}" وعايز أعرف معلومات أكتر.`;
    const whatsappUrl = `https://wa.me/201016419117?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <PageTransition>
      <div className="py-12 md:py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Button asChild variant="ghost" className="mb-8 text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-slate-100">
                <Link to="/services">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t({ en: 'Back to Services', ar: 'الرجوع للخدمات' })}
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="h-8 w-8" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-slate-100">
                  {t(title)}
                </h1>
              </div>
              <Button onClick={handleWhatsAppInquiry} size="lg" className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                <MessageCircle className="mr-2 h-5 w-5 rtl:ml-2 rtl:mr-0" />
                {t({ en: 'Inquire on WhatsApp', ar: 'استفسر على واتساب' })}
              </Button>
            </motion.div>

            <div className="prose prose-lg dark:prose-invert max-w-none prose-h2:text-gray-800 dark:prose-h2:text-slate-200 prose-h4:text-gray-700 dark:prose-h4:text-slate-300 prose-p:text-gray-600 dark:prose-p:text-slate-300 prose-li:text-gray-600 dark:prose-li:text-slate-300">
              {children}
            </div>
          </motion.div>
        </div>
      </div>
      <Contact />
    </PageTransition>
  );
};

export default ServicePageLayout;