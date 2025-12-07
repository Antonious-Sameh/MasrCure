import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { 
  Heart, CheckCircle, HelpCircle, ChevronDown, User, Shield, Home, Clock, Phone, Mail,
  Handshake, Sun, ShieldCheck, Soup, Activity, Quote, Star
} from 'lucide-react';
import ServicePageLayout from './ServicePageLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

const ElderlyCarePageConsistent = () => {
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

  // --- Data Definitions (Optimized for Warmth and Local Tone) ---

  const title = { en: 'Elderly Care Services', ar: 'رعاية كبار السن: حنان واهتمام' };
  const description = {
    en: 'We provide specialized and heartfelt care for our elders, ensuring they enjoy their golden years in comfort, safety, and with genuine companionship right at home.',
    ar: 'كبار السن ليهم مكانة خاصة عندنا. بنقدم لهم رعاية متخصصة كلها حنية واهتمام، عشان يعيشوا سنينهم براحة، أمان، وصحبة حقيقية في بيتهم.'
  };

  const howItWorks = {
    title: { en: 'Our Approach to Care', ar: 'إزاي بنقدم الرعاية؟ خطوة بخطوة' },
    steps: [
      { icon: User, title: { en: 'Initial Assessment', ar: 'فهم احتياجاتهم بالظبط' }, desc: { en: 'Detailed check of physical, mental, and personal daily requirements.', ar: 'تقييم دقيق للحالة الجسمانية والنفسية والاحتياجات اليومية الخاصة.' } },
      { icon: ShieldCheck, title: { en: 'Customized Plan', ar: 'خطة اهتمام على المقاس' }, desc: { en: 'Developing a care plan focused on safety, comfort, and personalized support.', ar: 'بناء خطة رعاية فردية بتركز على الأمان، الراحة، وكل التفاصيل اللي بتفرق معاهم.' } },
      { icon: Soup, title: { en: 'Daily Assistance', ar: 'مساعدة يومية كاملة' }, desc: { en: 'Help with meals, personal hygiene, mobility, and medication management.', ar: 'مساعدة في الأكل، النظافة الشخصية، الحركة، وتذكير الأدوية في مواعيدها.' } },
      { icon: Handshake, title: { en: 'Companionship & Support', ar: 'صحبة حقيقية ودعم نفسي' }, desc: { en: 'Engaging conversations, activities, and emotional support to keep spirits high.', ar: 'كلام لطيف، أنشطة مسلية، ودعم نفسي لرفع المعنويات وتبسيط يومهم.' } }
    ]
  };

  const services = {
    title: { en: 'Key Services Included', ar: 'الخدمات الأساسية اللي بنوفرها' },
    points: [
      { icon: Clock, title: { en: 'Medication Reminders', ar: 'تذكير بمواعيد الدواء' }, ar: 'تذكير دقيق بالأدوية وضمان أخذها في مواعيدها بدون نسيان.' },
      { icon: Activity, title: { en: 'Mobility & Exercise', ar: 'مساعدة في الحركة والتمارين' }, ar: 'مساعدة في المشي والحركة داخل المنزل أو خارجه (حسب الحاجة).' },
      { icon: Sun, title: { en: 'Personal Hygiene', ar: 'رعاية النظافة الشخصية' }, ar: 'المساعدة في الاستحمام والملابس والنظافة الشخصية براحة وخصوصية.' },
      { icon: Home, title: { en: 'Light Housekeeping', ar: 'مساعدة في تنظيم المنزل' }, ar: 'الاعتناء ببعض المهام المنزلية الخفيفة المتعلقة براحة المسن.' }
    ]
  };
  
  // إضافة قسم Testimonials ليتناسب مع كود ال Home Visits
  const testimonials = [
    { name: 'فاطمة م.', quote: { en: 'The caregiver was extremely patient and loving. My mother is much happier now.', ar: 'الرعاية كانت ممتازة ومقدمة الرعاية صبورة وحنونة جداً. والدتي مرتاحة جداً دلوقتي.' }, rating: 5 },
    { name: 'محمد ع.', quote: { en: 'Reliable and professional service. They handle medication reminders flawlessly.', ar: 'خدمة موثوقة ومحترفة. بيتعاملوا مع مواعيد الأدوية بشكل ممتاز.' }, rating: 5 },
    { name: 'ليلى س.', quote: { en: 'Genuine companionship makes a huge difference in their daily life.', ar: 'الصحبة الحقيقية اللي بيقدموها بتفرق كتير جداً في يومهم.' }, rating: 4 },
  ];

  const faq = [
    { q: { en: 'How do you ensure the caregiver is trustworthy?', ar: 'إزاي بتضمنوا إن اللي بيقدم الرعاية شخص موثوق فيه؟' }, a: { en: 'All our caregivers go through strict background checks, extensive training, and are certified. They are selected not just for skill, but for their genuine kindness and patience.', ar: 'كل مقدمي الرعاية بيعدوا بفحص شامل للسوابق، وتدريب مكثف، ومعتمدين. بنختارهم على أساس مهاراتهم وحنيتهم وصبرهم الحقيقي.' } },
    { q: { en: 'Can we customize the hours of care?', ar: 'هل ممكن نخصص ساعات الرعاية اللي محتاجينها؟' }, a: { en: 'Absolutely. We offer flexible schedules, from a few hours a day to 24/7 full-time care, designed to fit your family\'s needs.', ar: 'أكيد. بنوفر جداول مرنة جداً، تبدأ من كام ساعة في اليوم لحد رعاية كاملة 24/7، مصممة عشان تناسب احتياجات عائلتك بالظبط.' } },
    { q: { en: 'Is medical supervision available?', ar: 'هل في إشراف طبي متاح؟' }, a: { en: 'Yes, if needed, we coordinate with specialized nurses and doctors (home visits) to ensure comprehensive medical monitoring and care.', ar: 'نعم، لو في احتياج، بننسق مع ممرضين متخصصين وأطباء (زيارات منزلية) عشان نضمن المتابعة الطبية والرعاية الشاملة.' } }
  ];

  // --- Style Helpers (Using GREEN for Consistency) ---

  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const headingColor = isDark ? 'text-white' : 'text-gray-900'; 
  const accentColor = 'text-green-600 dark:text-green-400'; // Primary Green Accent
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  // Primary CTA Button is GREEN for consistency
  const btnClass = 'bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-500/30 transform hover:scale-105 transition-all duration-300 ease-out';
  const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
  // Gradient for Hero/Quote to match the green theme
  const bgGradientHero = isDark ? 'linear-gradient(135deg, #1f2937, #064e3b33)' : 'linear-gradient(135deg, #d9f99d, #a7f3d0)';
  const bgGradientQuote = isDark ? 'linear-gradient(90deg, #1f2937, #047857)' : 'linear-gradient(90deg, #10b981, #34d399)';

  // Helper for Stars (from HomeVisits code)
  const renderStars = (rating) => Array(5).fill(0).map((_, i) => (
    <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
  ));


  // --- Sticky Button Logic ---
  useEffect(() => {
    const handleScroll = () => {
      // Show sticky button after scrolling past 400px
      setIsSticky(window.scrollY > 400); 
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

      <ServicePageLayout title={title} icon={Heart}>

        {/* 1. Hero Section - GREEN Theme */}
        <div className={`relative p-8 md:p-16 rounded-[30px] mb-20 text-center overflow-hidden border ${borderClass} shadow-2xl`}
             style={{ background: bgGradientHero }}>
          <div className="relative z-10 flex flex-col items-center">
            {/* Heart icon is Green for care/health consistency */}
            <Heart className={`mx-auto w-24 h-24 mb-6 ${accentColor}`} strokeWidth={1.5} /> 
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
              {t({ en: 'Request A Care Consultation', ar: 'اطلب استشارة رعاية دلوقتي' })}
            </button>
          </div>
        </div>

        {/* 2. Emotional Quote/Card - Green Gradient */}
        <div className={`mb-20 p-8 md:p-12 rounded-[30px] shadow-3xl text-center`}
             style={{ background: bgGradientQuote }}>
            <Quote className="w-10 h-10 text-white mx-auto mb-4 opacity-70" fill="currentColor" />
            <p className="text-xl md:text-3xl font-light italic text-white leading-relaxed">
                {t({ en: "Giving back the love and care they gave us, ensuring their dignity and happiness always comes first.", ar: "رد الجميل بالاهتمام. كرامتهم وسعادتهم هي أولويتنا دائمًا." })}
            </p>
        </div>


        {/* 3. How We Care - Steps Section (Similar to Home Visits Steps) */}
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
                             bg-green-500 border-4 ${isDark ? 'border-gray-800' : 'border-green-100'} shadow-xl shadow-green-500/30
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

        {/* 4. Services Grid (The Essential Needs - Uses Green) */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(services.title)}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.points.map((s, i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-lg transition-transform duration-500 transform hover:scale-[1.05] border ${borderClass} bg-green-50/50 dark:bg-gray-700/50`}>
                <s.icon className={`w-10 h-10 mb-3 ${accentColor}`} strokeWidth={1.5} />
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(s.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t({ en: s.title.en, ar: s.ar })}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Testimonials Section (Adopted from Home Visits) */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>{t({ en: 'What Our Families Say', ar: 'رأي ناس جربت خدمتنا' })}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-xl transition-transform duration-300 hover:scale-[1.02] ${cardBg} border ${borderClass}`}>
                <Quote className={`${accentColor} w-8 h-8 mb-4`} />
                <p className={`text-lg italic mb-4 ${textColor} opacity-90`}>{t(testimonial.quote)}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className={`font-semibold ${headingColor}`}>{testimonial.name}</h4>
                    <div className="flex mt-1">{renderStars(testimonial.rating)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. FAQ Accordion (Clean & Functional - Uses Green) */}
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

        {/* 7. Contact/Booking Section (Target for CTA - Adopted from Home Visits/Elderly Care) */}
        <div ref={contactRef} id="contact-booking" className={`mb-32 md:mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} text-center`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-6 ${headingColor}`}>
            {t({ en: 'Start the Journey of Care', ar: 'ابدأ رحلة الرعاية والاهتمام الآن' })}
          </h2>
          <p className={`text-lg mb-10 ${textColor} opacity-90 max-w-2xl mx-auto`}>
            {t({ en: 'Contact us today to arrange a detailed, no-obligation consultation.', ar: 'كلمنا دلوقتي عشان نرتب استشارة مجانية ونفهم احتياجاتكم بالضبط.' })}
          </p>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* Call Button - Primary Green */}
            <a href={`tel:+2${CONTACT_PHONE}`} className={`p-6 rounded-2xl flex flex-col items-center justify-center text-white bg-green-600 hover:bg-green-700 shadow-xl shadow-green-500/50 transform hover:scale-105 transition-all duration-300 ease-out`}>
              <Phone className="w-8 h-8 mb-2" />
              <span className="font-semibold">{t({ en: 'Call Us', ar: 'اتصل بينا' })}</span>
              <span className="text-sm">{CONTACT_PHONE}</span>
            </a>
            {/* Online Booking Button (WhatsApp) - Green (universal chat color) */}
            <a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer" className={`p-6 rounded-2xl flex flex-col items-center justify-center text-white bg-green-700 hover:bg-green-800 shadow-xl shadow-green-700/50 transform hover:scale-105 transition-all duration-300 ease-out`}>
              <Handshake className="w-8 h-8 mb-2" />
              <span className="font-semibold">{t({ en: 'Chat on WhatsApp', ar: 'راسلنا واتساب' })}</span>
              <span className="text-sm">{t({ en: 'Quick & Easy', ar: 'سريعة ومريحة' })}</span>
            </a>
            {/* Email Button - Blue (universal email color) - Kept Blue for visual differentiation */}
            <a href={`mailto:${CONTACT_EMAIL}`} className={`p-6 rounded-2xl flex flex-col items-center justify-center text-white bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/50 transform hover:scale-105 transition-all duration-300 ease-out`}>
              <Mail className="w-8 h-8 mb-2" />
              <span className="font-semibold">{t({ en: 'Send Email', ar: 'ابعت رسالة' })}</span>
              <span className="text-sm">{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>

      </ServicePageLayout>

      {/* Sticky Book Now Button (Adopted from Elderly Care code) */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-transform duration-300 ease-in-out transform ${isSticky ? 'translate-y-0' : 'translate-y-full'}`}
           style={{ background: isDark ? 'rgba(17, 24, 39, 0.98)' : 'rgba(255, 255, 255, 0.98)', backdropFilter: 'blur(5px)' }}>
        <button
          onClick={scrollToContact}
          className={`w-full md:w-auto md:max-w-xs mx-auto block py-3 px-8 rounded-full text-lg font-bold ${btnClass} shadow-2xl shadow-green-500/50`}
        >
          {t({ en: 'Request A Care Consultation', ar: 'اطلب استشارة رعاية الآن' })}
        </button>
      </div>

    </div>
  );
};

export default ElderlyCarePageConsistent;