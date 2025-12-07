import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { 
  CheckCircle, HelpCircle, ChevronDown, Brain, User, Shield, MessageSquare, Clock,
  Phone, Mail, Heart
} from 'lucide-react'; // تم استيراد أيقونات أساسية وموثوقة
import ServicePageLayout from './ServicePageLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

const PsychologicalTherapyPageStable = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  const [openFAQ, setOpenFAQ] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const contactRef = useRef(null); // لربط زر CTA بقسم التواصل

  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);
  const scrollToContact = () => contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // --- بيانات التواصل (تستخدم في CTA) ---
  const CONTACT_PHONE = "01016419117";
  const CONTACT_EMAIL = "masrcure@gmail.com";
  const BOOKING_LINK = "https://wa.me/201016419117"; 

  // --- البيانات الموحدة للخدمة ---
  const title = { en: 'Psychological Therapy Services', ar: 'خدمات العلاج النفسي' };
  const description = {
    en: 'Mental health is as important as physical health. We offer confidential and professional psychological therapy sessions at home or online, providing a safe space to discuss challenges, manage stress, and work towards mental well-being with licensed therapists.',
    ar: 'الصحة النفسية مهمة زي الصحة الجسدية بالظبط. بنقدم جلسات علاج نفسي سرية واحترافية في البيت أو أونلاين، وبنوفر مساحة آمنة لمناقشة المشاكل، إدارة الضغط، والعمل على تحسين صحتك النفسية مع معالجين مرخصين.'
  };

  const howItWorks = {
    title: { en: 'Our Therapeutic Process', ar: 'خطوات رحلة العلاج النفسي' },
    steps: [
      { icon: Heart, title: { en: 'Initial Consultation & Trust', ar: 'استشارة مبدئية وبناء الثقة' }, desc: { en: 'A confidential talk to understand your concerns and establish a foundation of trust.', ar: 'حديث سري ومريح لفهم مخاوفك وتحديد الأهداف العلاجية.' } },
      { icon: User, title: { en: 'Expert Therapist Matching', ar: 'اختيار المعالج المتخصص' }, desc: { en: 'Connecting you with a licensed therapist whose expertise matches your specific needs.', ar: 'نوصلك بمعالج مرخص متخصص في حالتك (قلق، اكتئاب، ضغوط..).' } },
      { icon: MessageSquare, title: { en: 'Flexible Therapy Sessions', ar: 'جلسات علاج مرنة' }, desc: { en: 'Regular sessions (at home or online) utilizing evidence-based therapeutic approaches.', ar: 'جلسات منتظمة (في البيت أو أونلاين) باستخدام أساليب علاجية علمية مثبتة.' } },
      { icon: CheckCircle, title: { en: 'Goal-Oriented Progress & Growth', ar: 'التقدم نحو الشفاء والنمو' }, desc: { en: 'Working together to set and achieve measurable mental health goals for lasting well-being.', ar: 'العمل معاً لتحقيق أهدافك النفسية وضمان نمو واستقرار صحتك العقلية.' } }
    ]
  };

  const benefits = {
    title: { en: 'Why Choose Our Mental Wellness Services?', ar: 'لماذا تختار خدماتنا للعافية النفسية؟' },
    points: [
      { icon: Shield, title: { en: 'Complete Confidentiality', ar: 'سرية وخصوصية مطلقة' }, ar: 'ضمان أعلى مستويات السرية والخصوصية لجميع جلساتك ومناقشاتك.' },
      { icon: Brain, title: { en: 'Flexible Access', ar: 'مرونة في الوصول والرعاية' }, ar: 'رعاية احترافية في بيتك أو عبر الإنترنت، حسب اختيارك وراحتك.' },
      { icon: Clock, title: { en: 'Easy Scheduling', ar: 'سهولة تحديد المواعيد' }, ar: 'مرونة في تحديد مواعيد الجلسات التي تناسب جدولك اليومي.' },
      { icon: User, title: { en: 'Non-Judgmental Support', ar: 'بيئة داعمة وخالية من الأحكام' }, ar: 'توفير مساحة آمنة ومريحة للتعبير عن الذات بحرية تامة.' }
    ]
  };

  const faq = [
    { q: { en: 'Is online therapy as effective as in-person?', ar: 'هل العلاج الأونلاين فعال زي العلاج وجهًا لوجه؟' }, a: { en: 'Yes, numerous studies have shown that online therapy can be just as effective as in-person therapy for many conditions, providing flexibility and comfort.', ar: 'أيوه، دراسات كتير أثبتت إن العلاج الأونلاين فعال زي العلاج في المكتب لكثير من الحالات، مع ميزة المرونة والراحة.' } },
    { q: { en: 'How long does a typical therapy course last?', ar: 'عادةً، كم تستمر مدة العلاج؟' }, a: { en: 'The duration varies greatly depending on individual needs and goals. Some benefit from short-term sessions (8-12 weeks), while others prefer longer-term support.', ar: 'المدة بتختلف حسب احتياجات كل شخص وأهدافه. بعض الحالات تستفيد من جلسات قصيرة (8-12 أسبوع)، والبعض يفضل دعم على المدى الطويل.' } },
  ];

  // --- Style Helpers (Using Emerald/Teal for Mental Wellness) ---
  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const headingColor = isDark ? 'text-white' : 'text-emerald-900'; 
  const accentColor = 'text-emerald-600 dark:text-emerald-400'; // Emerald/Teal color
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const btnClass = 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-500/50 transform hover:scale-105 transition-all duration-300 ease-out';
  const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
  
  // Primary icon for the layout
  const PrimaryIcon = Brain; 

  // --- Sticky Button Logic ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) { 
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${bgColor} min-h-screen relative`}>
      <Helmet>
        <title>{t(title)} - MasrCure</title>
        <meta name="description" content={t(description)} />
      </Helmet>

      {/* ServicePageLayout هو العنصر الأساسي الذي يستقبل العنوان والأيقونة */}
      <ServicePageLayout title={title} icon={PrimaryIcon}>

        {/* 1. Hero Section - The Wellness Entrance (Emerald base) */}
        <div className={`relative p-8 md:p-16 rounded-[30px] mb-20 text-center overflow-hidden border ${borderClass} shadow-2xl`}
             style={{ 
               // Emerald/Light Green gradient for calmness
               background: isDark ? 'linear-gradient(135deg, #1f2937, #05966955)' : 'linear-gradient(135deg, #ecfdf5, #a7f3d0)'
             }}>
          <div className="relative z-10 flex flex-col items-center">
            <PrimaryIcon className={`mx-auto w-24 h-24 mb-6 ${accentColor}`} strokeWidth={1.5} />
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
              {t({ en: 'Book Your First Confidential Session', ar: 'احجز جلستك الأولى السرية الآن' })}
            </button>
          </div>
        </div>

        {/* 2. Motivational & Value Proposition Card (WOW Element: Focus on Confidentiality) */}
        <div className={`mb-20 p-8 md:p-12 rounded-[30px] shadow-3xl text-center`}
             style={{ 
               // Dark Emerald color for emphasis
               background: isDark ? 'linear-gradient(90deg, #1f2937, #059669)' : 'linear-gradient(90deg, #34d399, #10b981)' 
             }}>
            <Shield className="w-10 h-10 text-white mx-auto mb-4 opacity-80" fill="currentColor" />
            <p className="text-xl md:text-3xl font-light italic text-white leading-relaxed">
                {t({ en: "Your journey starts in a space of absolute confidentiality and non-judgment. We are here to listen.", ar: "رحلتك تبدأ في مساحة سرية مطلقة وخالية من أي حكم. نحن هنا لنستمع إليك." })}
            </p>
        </div>


        {/* 3. Key Benefits Grid */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(benefits.title)}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.points.map((p, i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-lg transition-transform duration-500 transform hover:scale-[1.05] border ${borderClass} bg-emerald-50/50 dark:bg-gray-700/50`}>
                <p.icon className={`w-10 h-10 mb-3 ${accentColor}`} strokeWidth={1.5} />
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(p.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t({ en: p.title.en, ar: p.ar })}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* 4. How It Works - Step-by-Step (Uses Emerald) */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(howItWorks.title)}
          </h2>
          <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Connector Line (Emerald color) */}
            <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-emerald-200 dark:bg-emerald-700 hidden lg:block`} />

            {howItWorks.steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10 group">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 relative
                             bg-emerald-500 border-4 border-white dark:border-gray-800 shadow-xl shadow-emerald-500/30
                             transition-all duration-300 group-hover:scale-110`}
                >
                  <step.icon className="w-10 h-10 text-white" strokeWidth={2} />
                  <span className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                                     bg-white dark:bg-gray-900 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-600`}>
                    {i + 1}
                  </span>
                </div>
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(step.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t(step.desc)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. FAQ Accordion (Clean & Functional - Uses Emerald) */}
        <div className={`${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} mb-20`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            <HelpCircle className={`inline w-10 h-10 mr-4 ${accentColor}`} />
            {t({ en: 'Frequently Asked Questions', ar: 'أسئلة شائعة حول العلاج النفسي' })}
          </h2>
          <div className="space-y-4">
            {faq.map((f, i) => (
              <div key={i}
                className={`rounded-2xl shadow-md transition-all duration-300 cursor-pointer overflow-hidden
                          ${cardBg} border ${borderClass}
                          ${openFAQ === i ? 'border-emerald-500 dark:border-emerald-400' : ''}`}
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

        {/* 6. Contact/Booking Section (Target for CTA - Uses Emerald) */}
        <div ref={contactRef} id="contact-booking" className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} text-center`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-6 ${headingColor}`}>
            {t({ en: 'Take the First Step Towards Wellness', ar: 'ابدأ خطوتك الأولى نحو العافية النفسية' })}
          </h2>
          <p className={`text-lg mb-10 ${textColor} opacity-90 max-w-2xl mx-auto`}>
            {t({ en: 'Contact us now to book your first confidential session and start your journey towards better mental health.', ar: 'تواصل معنا الآن لحجز أول جلسة سرية لك والبدء في رحلتك نحو صحة نفسية أفضل.' })}
          </p>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* Call Button - Emerald */}
            <a href={`tel:+2${CONTACT_PHONE}`} className={`p-6 rounded-2xl ${btnClass} flex flex-col items-center justify-center text-white`}>
              <Phone className="w-8 h-8 mb-2" />
              <span className="font-semibold">{t({ en: 'Call Us', ar: 'اتصل بينا' })}</span>
              <span className="text-sm">{CONTACT_PHONE}</span>
            </a>
            {/* Online Booking Button (WhatsApp) - Green (universal chat color) */}
            <a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer" className={`p-6 rounded-2xl ${btnClass} flex flex-col items-center justify-center text-white bg-green-600 hover:bg-green-700 shadow-green-500/50`}>
              <MessageSquare className="w-8 h-8 mb-2" /> {/* استخدام MessageSquare كبديل لـ Handshake هنا لـ WhatsApp */}
              <span className="font-semibold">{t({ en: 'Chat on WhatsApp', ar: 'راسلنا واتساب' })}</span>
              <span className="text-sm">{t({ en: 'Quick & Private', ar: 'سريعة وخصوصية' })}</span>
            </a>
            {/* Email Button - Blue (universal email color) */}
            <a href={`mailto:${CONTACT_EMAIL}`} className={`p-6 rounded-2xl ${btnClass} flex flex-col items-center justify-center text-white bg-blue-600 hover:bg-blue-700 shadow-blue-500/50`}>
              <Mail className="w-8 h-8 mb-2" />
              <span className="font-semibold">{t({ en: 'Send Email', ar: 'ابعت رسالة' })}</span>
              <span className="text-sm">{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>

      </ServicePageLayout>

      {/* Sticky Book Now Button (Always visible Call to Action - Emerald) */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-300 ${isSticky ? 'translate-y-0' : 'translate-y-full'}`}
           style={{ background: isDark ? 'linear-gradient(to top, rgba(17, 24, 39, 0.95), transparent)' : 'linear-gradient(to top, rgba(255, 255, 255, 0.95), transparent)' }}>
        <button
          onClick={scrollToContact}
          className={`w-full md:w-auto md:max-w-xs mx-auto block py-3 px-8 rounded-full text-lg font-bold ${btnClass}`}
        >
          {t({ en: 'Book Confidential Therapy Session', ar: 'احجز جلسة علاج نفسي سرية' })}
        </button>
      </div>

    </div>
  );
};

export default PsychologicalTherapyPageStable;