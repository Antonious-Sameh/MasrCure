import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { 
  Activity, CheckCircle, HelpCircle, ChevronDown, User, Shield, Home, Clock, Phone, Mail,
  Handshake, Target, Dribbble, ArrowRight, Sun, Zap, Award, Microscope, ClipboardCheck
} from 'lucide-react';
import ServicePageLayout from './ServicePageLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

const HomePhysicalTherapyPageConsistent = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  const [openFAQ, setOpenFAQ] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const contactRef = useRef(null); 

  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);
  const scrollToContact = () => contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const CONTACT_PHONE = "01016419117";
  const CONTACT_EMAIL = "masrcure@gmail.com";
  const BOOKING_LINK = "https://wa.me/201016419117"; 

  // --- Data Definitions ---

  const title = { en: 'Home Physical Therapy: Faster, Easier Recovery', ar: 'علاج طبيعي منزلي: تعافي أسرع وأسهل' };
  const description = {
    en: 'Receive highly professional physical therapy sessions delivered right to your home. We help you recover from injuries, surgeries, or manage chronic pain comfortably with personalized plans from licensed therapists.',
    ar: 'جلسات علاج طبيعي احترافية على أعلى مستوى بتوصل لحد باب بيتك. بنساعدك تتعافى من الإصابات، العمليات، أو تدير الألم المزمن بكل راحة، بخطط علاج شخصية من أخصائيين مرخصين.'
  };

  const benefits = [
    { icon: Home, title: { en: 'In-Home Comfort', ar: 'راحة منزلك أولاً' }, desc: { en: 'Avoid travel stress and receive care in your familiar environment.', ar: 'تجنب مشقة التنقل واستقبل الرعاية في بيئتك المألوفة والمريحة.' } },
    { icon: User, title: { en: 'One-on-One Attention', ar: 'تركيز كامل عليك' }, desc: { en: 'Dedicated, undivided attention from your therapist for the entire session.', ar: 'اهتمام كامل وفردي من الأخصائي طوال مدة الجلسة.' } },
    { icon: Shield, title: { en: 'Safety and Sterility', ar: 'أمان وتطهير دائم' }, desc: { en: 'Minimized exposure to external risks and a sterile treatment environment.', ar: 'تجنب الازدحام وتقليل مخاطر العدوى مع بيئة علاج معقمة.' } },
    { icon: Zap, title: { en: 'Faster Progress', ar: 'تعافي وتقدم أسرع' }, desc: { en: 'Personalized plans integrated into your home setting accelerate functional recovery.', ar: 'خطط علاج مصممة خصيصاً لبيتك بتساعد في استعادة الحركة بشكل أسرع.' } },
  ];

  const specialties = {
    title: { en: 'Conditions We Treat at Home', ar: 'الحالات اللي بنعالجها في البيت' },
    points: [
      { icon: Dribbble, title: { en: 'Sports Injuries & Rehab', ar: 'إصابات الملاعب والتأهيل' }, desc: { en: 'Treatment and rehabilitation for sports injuries and fractures.', ar: 'علاج وإعادة تأهيل للإصابات الرياضية والكسور.' } },
      { icon: Handshake, title: { en: 'Post-Surgical Recovery', ar: 'التعافي بعد العمليات' }, desc: { en: 'Accelerate recovery and restore movement after bone and joint surgeries.', ar: 'تسريع التعافي واستعادة الحركة بعد عمليات العظام والمفاصل.' } },
      { icon: Activity, title: { en: 'Stroke & Neurological Rehab', ar: 'تأهيل الجلطات والأعصاب' }, desc: { en: 'Specialized programs for stroke (cerebral thrombosis) and paralysis patients.', ar: 'برامج متخصصة لإعادة تأهيل مرضى الجلطات (السكتة الدماغية) والشلل.' } },
      { icon: Award, title: { en: 'Back & Neck Pain', ar: 'آلام الظهر والرقبة' }, desc: { en: 'Effective management and relief for acute and chronic spinal pain.', ar: 'إدارة وتخفيف آلام العمود الفقري الحادة والمزمنة.' } },
      { icon: Target, title: { en: 'Joint Pain & Arthritis', ar: 'آلام المفاصل والتهاباتها' }, desc: { en: 'Managing joint pain (arthritis) and improving mobility for the elderly.', ar: 'إدارة آلام المفاصل (التهاب المفاصل) وتحسين حركة كبار السن.' } }
    ]
  };

  const steps = [
    { icon: Phone, title: { en: '1. Easy Booking & Coordination', ar: '1. حجز وتنسيق سهل' }, desc: { en: 'Book your session via phone or WhatsApp. We coordinate the specialist’s visit time quickly.', ar: 'احجز جلستك بالتليفون أو واتساب. بننسق ميعاد وصول الأخصائي بسرعة قصوى.' } },
    { icon: Microscope, title: { en: '2. Clinical Assessment at Home', ar: '2. التقييم السريري في البيت' }, desc: { en: 'The therapist conducts a thorough physical assessment right where you are, using essential tools.', ar: 'الأخصائي بيقوم بتقييم شامل لحالتك الحركية والوظيفية باستخدام الأدوات اللازمة في مكانك.' } },
    { icon: ClipboardCheck, title: { en: '3. Personalized Treatment Plan', ar: '3. وضع خطة العلاج المخصصة' }, desc: { en: 'A custom plan is set, focusing on your goals, incorporating manual therapy and specialized exercises.', ar: 'تحديد خطة علاج فردية تركز على أهدافك، تتضمن العلاج اليدوي وتمارين متخصصة.' } },
    { icon: Clock, title: { en: '4. Consistent Follow-up & Support', ar: '4. جلسات ومتابعة مستمرة' }, desc: { en: 'Start your regular sessions, track your progress, and receive guidance until full functional recovery.', ar: 'تبدأ الجلسات المنتظمة، ويتم متابعة تطورك خطوة بخطوة حتى استعادة كامل وظائفك الحركية.' } }
  ];

  const faq = [
    { q: { en: 'Is home physical therapy effective?', ar: 'هل العلاج الطبيعي في البيت فعال بنفس القدر؟' }, a: { en: 'Absolutely. It is often more effective because treatment is tailored to your actual home environment, leading to better functional recovery. Our therapists bring all necessary equipment.', ar: 'أكيد. في الغالب بيكون أكثر فعالية لأن العلاج بيتم تصميمه على بيئتك الحقيقية، وده بيسرع من استعادة وظائف الجسم. الأخصائيين بتوعنا بيجيبوا كل المعدات اللازمة.' } },
    { q: { en: 'How long is a therapy session?', ar: 'مدة الجلسة بتكون قد إيه؟' }, a: { en: 'Sessions typically last between 45 to 60 minutes, focusing entirely on your personalized plan for maximum benefit.', ar: 'عادةً الجلسة بتكون من 45 لـ 60 دقيقة. التركيز بيكون كامل على خطة العلاج المخصصة ليك لتحقيق أقصى استفادة.' } },
  ];

  // --- Style Helpers ---
  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const headingColor = isDark ? 'text-white' : 'text-gray-900'; 
  const accentColor = 'text-green-600 dark:text-green-400'; 
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const btnClass = 'bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-500/30 transform hover:scale-105 transition-all duration-300 ease-out';
  const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
  const bgGradientHero = isDark ? 'linear-gradient(135deg, #1f2937, #064e3b33)' : 'linear-gradient(135deg, #d9f99d, #a7f3d0)'; 


  // --- Sticky Button Logic ---
  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className={`${bgColor} min-h-screen relative`}>
      <Helmet>
        <title>{t(title)} - MasrCure</title>
        <meta name="description" content={t(description)} />
      </Helmet>

      <ServicePageLayout title={title} icon={Activity}>

        {/* 1. Hero Section */}
        <div className={`relative p-8 md:p-16 rounded-[30px] mb-20 text-center overflow-hidden border ${borderClass} shadow-2xl`}
             style={{ background: bgGradientHero }}>
          <div className="relative z-10 flex flex-col items-center">
            <Activity className={`mx-auto w-24 h-24 mb-6 ${accentColor}`} strokeWidth={1.5} />
            <h1 className={`text-4xl md:text-6xl font-extrabold mb-4 ${headingColor} leading-tight`}>
              {t(title)}
            </h1>
            <p className={`text-lg md:text-2xl mb-10 font-light max-w-4xl mx-auto ${textColor} opacity-90`}>
              {t(description)}
            </p>
            <button 
              className={`py-4 px-12 rounded-full text-xl font-bold ${btnClass}`}
              onClick={scrollToContact}
            >
              {t({ en: 'Book Your First Session Now', ar: 'احجز جلستك الأولى الآن' })}
            </button>
          </div>
        </div>

        {/* 2. Benefits Section */}
        <div className="mb-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className={`group ${cardBg} p-8 rounded-3xl shadow-xl flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border ${borderClass}`}>
              <b.icon className={`w-12 h-12 mb-5 ${accentColor} group-hover:text-green-500 transition-colors duration-300`} strokeWidth={1.5} />
              <h3 className={`font-bold text-xl mb-3 ${headingColor}`}>{t(b.title)}</h3>
              <p className={`text-base ${textColor} opacity-80`}>{t(b.desc)}</p>
            </div>
          ))}
        </div>

        {/* 3. Specialties/Conditions Grid */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(specialties.title)}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {specialties.points.map((s, i) => (
              <div key={i} className={`p-5 rounded-2xl shadow-lg transition-transform duration-300 ease-in-out text-center cursor-pointer ${cardBg} border ${borderClass} transform hover:scale-105 hover:bg-green-50 dark:hover:bg-gray-700`}>
                <s.icon className={`mx-auto w-10 h-10 mb-4 ${accentColor}`} strokeWidth={1.5} />
                <h3 className={`font-semibold text-lg ${headingColor} mb-1`}>{t(s.title)}</h3>
                <p className={`text-sm ${textColor} opacity-70`}>{t(s.desc)}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* 4. How It Works - Step-by-Step (The Fixed Section) */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t({ en: 'Your Simple Recovery Process', ar: 'خطوات بسيطة عشان يوصلك العلاج' })}
          </h2>
          <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Connector Line (Green color) */}
            <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-green-200 dark:bg-green-700 hidden lg:block`} />

            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10 group bg-transparent p-2 rounded-xl transition-shadow duration-300 hover:shadow-lg">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 relative
                             bg-green-500 border-4 ${isDark ? 'border-gray-800' : 'border-green-100'} 
                             shadow-xl shadow-green-500/30 transition-all duration-300 group-hover:scale-105`}
                >
                  <step.icon className="w-10 h-10 text-white" strokeWidth={2} /> 
                  <span className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                                     bg-white dark:bg-gray-900 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-600`}>
                    {i + 1}
                  </span>
                </div>
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(step.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t(step.desc)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. FAQ Accordion */}
        <div className={`${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} mb-20`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t({ en: 'Frequently Asked Questions', ar: 'أسئلة ممكن تكون في بالك' })}
          </h2>
          <div className="space-y-4">
            {faq.map((f, i) => (
              <div key={i}
                className={`rounded-2xl shadow-md transition-all duration-300 cursor-pointer overflow-hidden
                          ${cardBg} border ${borderClass}
                          ${openFAQ === i ? 'border-green-500 dark:border-green-400' : ''}`}
                onClick={() => toggleFAQ(i)}
              >
                <div className="flex justify-between items-center p-5">
                  <h4 className={`font-semibold text-lg md:text-xl ${headingColor}`}>{t(f.q)}</h4>
                  <ChevronDown className={`${accentColor} transform transition-transform duration-300 ${openFAQ === i ? 'rotate-180' : ''} w-6 h-6 flex-shrink-0`} />
                </div>
                {openFAQ === i && (
                  <div className={`p-5 pt-0 border-t ${borderClass}`}>
                    <p className={`text-base md:text-lg ${textColor} opacity-80`}>{t(f.a)}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 6. Contact/Booking Section */}
        <div ref={contactRef} id="contact-booking" className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} text-center`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-6 ${headingColor}`}>
            {t({ en: 'Ready to Move Freely Again?', ar: 'جاهز ترجع تتحرك براحة من جديد؟' })}
          </h2>
          <p className={`text-lg mb-10 ${textColor} opacity-90 max-w-2xl mx-auto`}>
            {t({ en: 'Call or message us on WhatsApp to schedule your personalized home session.', ar: 'اتصل بينا أو ابعتلنا على واتساب عشان تحدد ميعاد جلستك المخصصة.' })}
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href={`tel:${CONTACT_PHONE}`} className={`px-8 py-4 rounded-full font-bold ${btnClass}`}>{t({ en: 'Call Now', ar: 'اتصل دلوقتي' })}</a>
            <a href={BOOKING_LINK} target="_blank" className={`px-8 py-4 rounded-full font-bold ${btnClass}`}>{t({ en: 'Book via WhatsApp', ar: 'احجز على واتساب' })}</a>
          </div>
        </div>

      </ServicePageLayout>

      {/* Sticky Book Now Button */}
      {isSticky && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <a href={BOOKING_LINK} target="_blank" className={`px-8 py-4 rounded-full font-bold ${btnClass} shadow-2xl shadow-green-500/50 animate-bounce`}>
            {t({ en: 'Book Session Now', ar: 'احجز الجلسة الآن' })}
          </a>
        </div>
      )}

    </div>
  );
};

export default HomePhysicalTherapyPageConsistent;