import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Activity, Shield, Brain, Users, HeartPulse } from 'lucide-react';
// تأكد من أن هذا المسار صحيح في بيئتك
import { useLanguage } from '@/contexts/LanguageContext'; 
import { Link } from 'react-router-dom';

const ServicesTealAccent = () => {
  const { t, language } = useLanguage();

  // --- بيانات الخدمات الموحدة (تم الإبقاء عليها كما هي) ---
  const services = [
    {
      icon: Activity,
      title: { en: 'Home Physical Therapy', ar: 'علاج طبيعي منزلي' },
      description: { en: 'Professional physical therapy sessions in the comfort of your home for recovery and mobility.', ar: 'جلسات علاج طبيعي احترافية في راحة بيتك للمساعدة في التعافي والحركة.' },
      link: '/services/home-physical-therapy',
    },
    {
      icon: Users,
      title: { en: '24-Hour Nursing Care', ar: 'تمريض ورعاية على مدار 24 ساعة' },
      description: { en: 'Round-the-clock nursing care by qualified and compassionate professionals.', ar: 'رعاية تمريضية متخصصة ومستمرة على مدار الساعة من متخصصين مؤهلين.' },
      link: '/services/24-hour-nursing',
    },
    {
      icon: Shield,
      title: { en: 'Home Tests & Analysis', ar: 'فحوصات وتحاليل منزلية' },
      description: { en: 'Convenient sample collection and testing at your doorstep with rapid and reliable results.', ar: 'سحب عينات وعمل التحاليل بسهولة وانت في مكانك بنتائج سريعة وموثوقة.' },
      link: '/services/home-tests',
    },
    {
      icon: HeartPulse,
      title: { en: 'Elderly Care ', ar: 'رعاية كبار السن ' },
      description: { en: 'Dedicated care for seniors .', ar: 'رعاية مخصصة لكبار السن .' },
      link: '/services/elderly-care',
    },
    {
      icon: Brain,
      title: { en: 'Psychological Therapy', ar: 'خدمات العلاج النفسي' },
      description: { en: 'Confidential and professional psychological support sessions at home or online for mental wellness.', ar: 'جلسات دعم نفسي سرية واحترافية في البيت أو أونلاين لدعم صحتك النفسية.' },
      link: '/services/psychological-therapy',
    },
    {
      icon: Stethoscope,
      title: { en: 'Home Medical Checkups', ar: 'كشوفات طبية منزلية' },
      description: { en: 'A wide range of specialized medical services and doctor check-ups available upon request.', ar: 'مجموعة واسعة من الخدمات الطبية المتخصصة وكشوفات الأطباء المتاحة حسب الطلب.' },
      link: '/services/diverse-medical-services',
    }
  ];

  // --- Framer Motion Variants (تم الإبقاء عليها كما هي) ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };
  
  // --- تثبيت أنماط اللون الأخضر الهادئ (Teal) ---
  const TEAL_COLOR_CLASS = 'text-teal-600 dark:text-teal-400';
  const TEAL_GRADIENT_CLASS = 'from-teal-500 to-teal-700'; 
  const TEAL_SHADOW_CLASS = 'shadow-teal-500/50';
  
  // --- *إضافة الكلاس لضبط اتجاه النص حسب اللغة* ---
  // هذا يضمن أن النص العربي يظهر بشكل صحيح (من اليمين لليسار) على مستوى القسم
  const dirClass = language === 'ar' ? 'rtl' : 'ltr'; 

  return (
    <section 
      id="services" 
      className={`py-16 md:py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-500 ${dirClass}`}
    >
      {/* تعديل: استخدام `p-4 sm:px-6 lg:px-8` لتحكم أدق في المساحات على الموبايل */}
      <div className="container mx-auto p-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* --- العنوان الرئيسي --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className={`text-base sm:text-lg font-semibold mb-2 ${TEAL_COLOR_CLASS}`}> 
            {t({ en: 'Your Health, Our Priority', ar: 'صحتك أولويتنا' })}
          </p>
          {/* تعديل: تصغير حجم العنوان على الشاشات الصغيرة (text-3xl) */}
          <h2 className={`text-3xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 md:mb-6 leading-tight`}>
            {t({ en: 'Comprehensive Home Medical Services', ar: 'خدمات الرعاية الطبية المنزلية الشاملة' })}
          </h2>
          {/* تعديل: تصغير حجم النص على الشاشات الصغيرة (text-lg) */}
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto px-2">
            {t({
              en: 'We bring expert medical care, compassion, and convenience directly to your doorstep.',
              ar: 'نقدم الرعاية الطبية المتخصصة، والرحمة، والراحة مباشرةً إلى عتبة منزلك.'
            })}
          </p>
        </motion.div>

        {/* --- بطاقات الخدمات --- */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title.en}
              variants={itemVariants}
              whileHover={{ 
                y: -6, // تغيير بسيط للارتفاع ليناسب الموبايل
                boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.2)" // ظل أقل حدة
              }}
              className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 transition-all duration-300 group overflow-hidden"
            >
              {/* تعديل: تصغير المساحة الداخلية (p-6) على الموبايل */}
              <Link to={service.link} className="w-full h-full p-6 sm:p-8 flex flex-col"> 
                
                {/* الأيقونة */}
                {/* تعديل: تصغير حجم الأيقونة (w-14 h-14) على الموبايل */}
                <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${TEAL_GRADIENT_CLASS} text-white rounded-full flex items-center justify-center mb-5 sm:mb-6 transform group-hover:scale-105 transition-transform duration-300 shadow-lg ${TEAL_SHADOW_CLASS}`}>
                  <service.icon className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>
                
                {/* العنوان */}
                {/* تعديل: تصغير حجم العنوان على الموبايل (text-xl) */}
                <h3 className={`text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 transition-colors duration-300 group-hover:text-teal-600 dark:group-hover:text-teal-400`}>
                  {t(service.title)}
                </h3>
                
                {/* الوصف */}
                {/* إضافة `text-sm` لتفادي ظهور سكرول أفقي بسبب النص الطويل على الموبايل */}
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed flex-grow">
                  {t(service.description)}
                </p>
                
                {/* زر التفاصيل/السهم */}
                {/* تعديل: استخدام `me-2` للعربي و `ms-2` للإنجليزي لضمان التباعد الصحيح للسهم */}
                <div className={`mt-4 font-semibold flex items-center ${TEAL_COLOR_CLASS} transition-transform duration-300 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                  {t({ en: 'Learn More', ar: 'اكتشف المزيد' })}
                  
                  <span className={`h-4 w-4 inline-block transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${language === 'ar' ? 'me-2' : 'ms-2'}`}>
                    {language === 'ar' ? '←' : '→'}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesTealAccent;