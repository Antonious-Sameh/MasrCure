import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  const spring = {
    type: "spring",
    stiffness: 700,
    damping: 30
  };

  return (
    <div
      onClick={toggleLanguage}
      className={`w-16 h-8 flex items-center bg-teal-100 rounded-full p-1 cursor-pointer transition-colors duration-300 ${language === 'ar' ? 'justify-end bg-teal-500' : 'justify-start'}`}
    >
      <motion.div
        layout
        transition={spring}
        className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-teal-600 font-bold shadow-md"
      >
        {language === 'en' ? 'En' : 'ع'}
      </motion.div>
    </div>
  );
};

export default LanguageToggle;