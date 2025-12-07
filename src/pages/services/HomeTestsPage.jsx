import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { 
  Shield, CheckCircle, HelpCircle, ChevronDown, Clock, FlaskConical, Download, Calendar, 
  Phone, Mail, Handshake, Heart, Droplet, Sun, FastForward 
} from 'lucide-react';
import ServicePageLayout from './ServicePageLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

const HomeTestsPageConsistent = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const [openFAQ, setOpenFAQ] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const contactRef = useRef(null); // Hook for scrolling

  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);
  const scrollToContact = () => contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // --- البيانات الخاصة بالتواصل الفعلي ---
  const CONTACT_PHONE = "01016419117";
  const CONTACT_EMAIL = "masrcure@gmail.com";
  const BOOKING_LINK = "https://wa.me/201016419117"; 

  // --- Data Definitions ---
  const title = { en: 'Home Tests & Analysis', ar: 'تحاليل وفحوصات منزلية: دقة وأمان' };
  const description = {
    en: 'Receive laboratory services right in the comfort of your home. We ensure accurate results, professional sample collection by certified phlebotomists, and fast, digital delivery. Quality healthcare without leaving your doorstep.',
    ar: 'خدمات التحاليل المعملية لحد عندك في البيت. بنضمنلك نتايج دقيقة، سحب عينات احترافي على يد أخصائيين معتمدين، واستلام رقمي سريع. رعاية صحية بجودة عالية وأنت مرتاح.'
  };

  const howItWorks = {
    title: { en: 'How It Works', ar: 'خطوات التحليل في البيت' },
    steps: [
      { icon: Calendar, title: { en: 'Book Appointment', ar: 'احجز ميعادك' }, desc: { en: 'Easily schedule your test online or via phone at your convenience.', ar: 'احجز التحليل أونلاين أو بالتليفون في الميعاد المناسب ليك.' } },
      { icon: Droplet, title: { en: 'Sample Collection', ar: 'سحب العينة بأمان' }, desc: { en: 'Our certified specialist arrives, collects the sample professionally, ensuring zero discomfort.', ar: 'أخصائي معتمد بيوصلك، ويسحب العينة باحترافية وبدون أي قلق.' } },
      { icon: FlaskConical, title: { en: 'Certified Lab Processing', ar: 'تحليل في معمل معتمد' }, desc: { en: 'The sample is safely transported and processed in our certified partner laboratories.', ar: 'العينة بتتنقل بأمان تام وتتحلل في معاملنا المعتمدة لضمان الدقة.' } },
      { icon: Download, title: { en: 'Results Delivery', ar: 'استلام النتايج رقمياً' }, desc: { en: 'Results are delivered quickly (usually 24-48 hrs) via digital channels for instant access.', ar: 'النتايج بتوصلك بسرعة (عادةً 24-48 ساعة) رقمياً عشان تشوفها في أي وقت.' } }
    ]
  };

  const testsWeOffer = {
    title: { en: 'Popular Tests Available', ar: 'أشهر التحاليل المتاحة في البيت' },
    points: [
      { icon: Heart, title: { en: 'Full Blood Count (CBC)', ar: 'صورة دم كاملة' }, desc: { en: 'Comprehensive blood cell analysis, essential for general diagnosis.', ar: 'فحص شامل لخلايا الدم، ضروري للتشخيص العام.' } },
      { icon: FastForward, title: { en: 'Diabetes Panel (HBA1c)', ar: 'باقة السكر الشاملة' }, desc: { en: 'Tests for HbA1c, fasting and post-prandial glucose levels.', ar: 'فحص السكر التراكمي والسكر الصائم والفاطر.' } },
      { icon: Sun, title: { en: 'Vitamin D & Minerals', ar: 'فيتامين د والمعادن' }, desc: { en: 'Checking the levels of essential vitamins and minerals in the body.', ar: 'فحص مستويات الفيتامينات الأساسية في الجسم.' } },
      { icon: Shield, title: { en: 'Hormone & Thyroid Tests', ar: 'تحاليل الهرمونات والغدة الدرقية' }, desc: { en: 'Specialized examinations for hormones and thyroid functions.', ar: 'فحوصات متخصصة للهرمونات ووظائف الغدة.' } }
    ]
  };

  const benefits = [
    { icon: Shield, title: { en: 'Guaranteed Accuracy', ar: 'دقة وموثوقية مضمونة' }, desc: { en: 'Only accredited labs and strict international protocols are used.', ar: 'نتعاون مع معامل معتمدة ونتبع أشد البروتوكولات الدولية.' } },
    { icon: Clock, title: { en: 'Fast Digital Results', ar: 'نتايج سريعة ورقمية' }, desc: { en: 'Receive results quickly (24-48 hrs) via email or digital channels.', ar: 'استلم نتايجك بسرعة فائقة (24-48 ساعة) عبر قنواتنا الرقمية.' } },
    { icon: CheckCircle, title: { en: 'Certified Specialists', ar: 'أخصائيون سحب معتمدون' }, desc: { en: 'Professional sample collection by highly-trained and certified phlebotomists.', ar: 'سحب العينات على يد أخصائيين مؤهلين ومدربين على أعلى مستوى.' } },
    { icon: Handshake, title: { en: 'Ultimate Comfort', ar: 'راحة مطلقة في بيتك' }, desc: { en: 'Avoid traffic, waiting rooms, and public exposure by testing at home.', ar: 'اكتشف صحتك بدون زحمة أو قلق من العدوى، وأنت مرتاح.' } },
  ];

  const faq = [
    { q: { en: 'How is the quality and accuracy guaranteed?', ar: 'إزاي بتضمنوا جودة ودقة النتايج؟' }, a: { en: 'We partner only with accredited labs and our phlebotomists follow strict international protocols for sample handling, transportation, and storage.', ar: 'نتعاون فقط مع معامل مرخصة ومعتمدة. الأخصائيين بتوعنا بيتبعوا بروتوكولات دولية صارمة لضمان سلامة العينات ودقة التحليل.' } },
    { q: { en: 'Do you offer COVID-19 PCR tests at home?', ar: 'هل بتقدموا تحليل كورونا PCR في البيت؟' }, a: { en: 'Yes, we provide safe and rapid COVID-19 PCR home collection with fast results delivered digitally.', ar: 'نعم، نوفر خدمة سحب عينة PCR كورونا في المنزل بأمان وسرعة في ظهور النتيجة رقمياً.' } },
    { q: { en: 'What preparation is needed for the home test?', ar: 'إيه المطلوب مني أعمله قبل سحب العينة؟' }, a: { en: 'It depends on the test. For fasting tests, you will be instructed. Generally, no special preparation is needed for most routine tests.', ar: 'ده بيعتمد على نوع التحليل. لو بيحتاج صيام، هيتم إخبارك بالتفاصيل. أغلب التحاليل الروتينية مش بتحتاج تحضير خاص.' } },
  ];


  // --- Style Helpers (Using Green for Consistency) ---

  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const headingColor = isDark ? 'text-white' : 'text-gray-900'; 
  const accentColor = 'text-green-600 dark:text-green-400'; // اللون الليموني/الأخضر
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const btnClass = 'bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-500/30 transform hover:scale-105 transition-all duration-300 ease-out';
  const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
  const bgGradientHero = isDark ? 'linear-gradient(135deg, #1f2937, #064e3b33)' : 'linear-gradient(135deg, #d9f99d, #a7f3d0)'; // تدرج ليموني
  const secondaryAccent = 'text-green-500 dark:text-green-400'; // استخدمت الأخضر أيضًا للثبات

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

      <ServicePageLayout title={title} icon={FlaskConical}>

        {/* 1. Hero Section - Matched Style (Green Gradient) */}
        <div className={`relative p-8 md:p-16 rounded-[30px] mb-20 text-center overflow-hidden border ${borderClass} shadow-2xl`}
             style={{ background: bgGradientHero }}>
          <div className="relative z-10 flex flex-col items-center">
            <FlaskConical className={`mx-auto w-24 h-24 mb-6 ${accentColor}`} strokeWidth={1.5} />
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
              {t({ en: 'Book Your Home Lab Test Now', ar: 'احجز تحاليلك المنزلية الآن' })}
            </button>
          </div>
        </div>
        
        {/* 2. Benefits Section (Matched Grid Style) */}
        <div className="mb-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className={`group ${cardBg} p-8 rounded-3xl shadow-xl flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border ${borderClass}`}>
              <b.icon className={`w-12 h-12 mb-5 ${accentColor} group-hover:text-green-500 transition-colors duration-300`} strokeWidth={1.5} />
              <h3 className={`font-bold text-xl mb-3 ${headingColor}`}>{t(b.title)}</h3>
              <p className={`text-base ${textColor} opacity-80`}>{t(b.desc)}</p>
            </div>
          ))}
        </div>

        {/* 3. Popular Tests We Offer Grid (Matched Grid Style) */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(testsWeOffer.title)}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testsWeOffer.points.map((s, i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-lg transition-transform duration-500 transform hover:scale-[1.05] hover:bg-green-50 dark:hover:bg-gray-700/50 border ${borderClass} ${cardBg}`}>
                <s.icon className={`w-10 h-10 mb-3 ${accentColor}`} strokeWidth={1.5} />
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(s.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t(s.desc)}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* 4. How It Works - Step-by-Step (Matched Style - Green) */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(howItWorks.title)}
          </h2>
          <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Connector Line (Green color) */}
            <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-green-200 dark:bg-green-700 hidden lg:block`} />

            {howItWorks.steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10 group">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 relative
                             bg-green-500 border-4 border-white dark:border-gray-800 shadow-xl shadow-green-500/30
                             transition-all duration-300 group-hover:scale-110`}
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

        {/* 5. FAQ Accordion (Matched Style - Green) */}
        <div className={`${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} mb-20`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t({ en: 'Frequently Asked Questions', ar: 'أسئلة شائعة عن التحاليل المنزلية' })}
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

        {/* 6. Contact/Booking Section (Matched Style - Green) */}
        <div ref={contactRef} id="contact-booking" className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} text-center`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-6 ${headingColor}`}>
            {t({ en: 'Ready to Book Your Test?', ar: 'جاهز تحجز تحاليلك وأنت مرتاح؟' })}
          </h2>
          <p className={`text-lg md:text-xl mb-8 ${textColor} opacity-90 max-w-2xl mx-auto`}>
            {t({ en: 'Call or message us on WhatsApp to schedule your visit.', ar: 'اتصل بينا أو ابعتلنا على واتساب عشان تحدد ميعادك.' })}
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href={`tel:${CONTACT_PHONE}`} className={`px-8 py-4 rounded-full text-xl font-bold ${btnClass}`}>{t({ en: 'Call Now', ar: 'اتصل دلوقتي' })}</a>
            <a href={BOOKING_LINK} target="_blank" className={`px-8 py-4 rounded-full text-xl font-bold ${btnClass}`}>{t({ en: 'Book via WhatsApp', ar: 'احجز على واتساب' })}</a>
          </div>
        </div>

      </ServicePageLayout>

      {/* Sticky Book Now Button (Matched Style - Green) */}
      {isSticky && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <a href={BOOKING_LINK} target="_blank" className={`px-8 py-4 rounded-full font-bold ${btnClass} shadow-2xl shadow-green-500/50 animate-bounce`}>
            {t({ en: 'Book Now', ar: 'احجز دلوقتي' })}
          </a>
        </div>
      )}
    </div>
  );
};

export default HomeTestsPageConsistent;