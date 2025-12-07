import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { 
  Users, CheckCircle, ChevronDown, Clock, Shield, Heart, Activity, 
  Bandage, Phone, Handshake 
} from 'lucide-react';

// افتراض أن هذه الاستيرادات موجودة ومتاحة في مشروعك
// إذا لم تكن هذه الاستيرادات موجودة، يجب عليك توفيرها أو استبدالها بمكوناتك الخاصة.
// لغرض التشغيل السليم للكود، سأفترض وجودها.
const ServicePageLayout = ({ children, title, icon: Icon }) => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {children}
    </div>
);
const useLanguage = () => ({ t: (key) => key.ar || key.en }); // محاكاة بسيطة لدالة الترجمة
const useTheme = () => ({ theme: 'light' }); // محاكاة بسيطة للثيم

const NursingCarePageConsistent = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const [openFAQ, setOpenFAQ] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const contactRef = useRef(null); 

  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);
  const scrollToContact = () => { contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  
  // --- بيانات التواصل ---
  const CONTACT_PHONE = "01016419117";
  const BOOKING_LINK = "https://wa.me/201016419117"; 

  // --- البيانات الموحدة للخدمة ---
  const titleData = { en: '24-Hour Nursing Care', ar: 'تمريض ورعاية على مدار 24 ساعة' };
  const description = {
    en: 'Receive specialized, around-the-clock medical care from certified nurses in the familiarity of your home. We offer continuous monitoring, medication management, and expert support for complex conditions.',
    ar: 'رعاية طبية متخصصة ومستمرة على مدار الساعة من ممرضين وممرضات مؤهلين داخل بيتك. بنوفر مراقبة دائمة، إدارة الأدوية، ودعم الخبراء للحالات المعقدة.'
  };

  const howItWorks = {
    title: { en: 'Our Commitment to Continuous Care', ar: 'التزامنا بالرعاية المستمرة: خطواتنا' },
    steps: [
      { icon: Activity, title: { en: 'Comprehensive Needs Assessment', ar: 'تقييم طبي شامل' }, desc: { en: 'Detailed evaluation of the patient’s medical and lifestyle requirements by a supervisor.', ar: 'تقييم دقيق لاحتياجات المريض الطبية والحياتية بمعرفة مشرف مختص.' } },
      { icon: Heart, title: { en: 'Personalized Care Plan', ar: 'خطة تمريض مخصصة' }, desc: { en: 'Developing a detailed nursing plan in coordination with the treating physician.', ar: 'بناء خطة تمريض مفصلة بالتنسيق مع الطبيب المعالج للحالة.' } },
      { icon: Users, title: { en: 'Qualified Nurse Matching', ar: 'اختيار طاقم التمريض' }, desc: { en: 'Assigning a licensed, experienced nurse best suited for the patient’s specific needs and personality.', ar: 'تحديد ممرض/ة مرخص/ة ومناسب لاحتياجات المريض وشخصيته.' } },
      { icon: Clock, title: { en: '24/7 Monitoring & Support', ar: 'مراقبة ودعم 24 ساعة' }, desc: { en: 'Continuous care, vital sign monitoring, and immediate response to any changes in the patient’s condition.', ar: 'رعاية مستمرة، متابعة العلامات الحيوية، واستجابة سريعة لأي تغير في الحالة.' } }
    ]
  };

  const services = {
    title: { en: 'Key Nursing Services Provided', ar: 'مهام التمريض الأساسية اللي بنقدمها' },
    points: [
      { icon: Shield, title: { en: 'Medication Management', ar: 'إدارة الأدوية والمواعيد' }, ar: 'إعطاء الحقن، المحاليل، والمتابعة الدقيقة لمواعيد الأدوية.' },
      { icon: Bandage, title: { en: 'Wound Care & Dressings', ar: 'الاهتمام بالجروح وتغيير الغيارات' }, ar: 'التعقيم والعناية بالجروح وقرح الفراش بطرق احترافية لمنع العدوى.' },
      { icon: CheckCircle, title: { en: 'Vital Signs Monitoring', ar: 'مراقبة العلامات الحيوية' }, ar: 'قياس الضغط والسكر والحرارة ونبضات القلب وتسجيلها بشكل دوري.' },
      { icon: Activity, title: { en: 'Personal Care & Mobility', ar: 'مساعدة في العناية الشخصية والحركة' }, ar: 'المساعدة في النظافة الشخصية، التغذية، والمساعدة على الحركة بأمان.' }
    ]
  };

  const faq = [
    { q: { en: 'For what period can I book 24-hour care?', ar: 'إيه الفترة اللي ممكن أحجز فيها رعاية 24 ساعة؟' }, a: { en: 'We offer flexible bookings: daily, weekly, or monthly contracts, depending on the patient’s recovery period or chronic care requirements.', ar: 'الحجز مرن: بنوفر عقود يومية، أسبوعية، أو شهرية، حسب فترة تعافي المريض أو احتياجه للرعاية المزمنة.' } },
    { q: { en: 'How do you ensure the nurse is highly qualified?', ar: 'إزاي بتضمنوا إن الممرض مؤهل على أعلى مستوى؟' }, a: { en: 'All our nurses are licensed, have extensive hospital experience, pass rigorous background checks, and receive specialized training in home care.', ar: 'كل الممرضين والممرضات عندنا مرخصين، وليهم خبرة واسعة في المستشفيات، وبيمروا بفحوصات أمان شاملة وتدريب متخصص على الرعاية المنزلية.' } },
  ];

  // --- Style Helpers (موحدة باللون الأخضر Green) ---

  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const headingColor = isDark ? 'text-white' : 'text-gray-900'; 
  const accentColor = 'text-green-600 dark:text-green-400'; 
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  // تم تعديل الظل واللون الأساسي إلى الأخضر
  const btnClass = 'bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-500/30 transform hover:scale-105 transition-all duration-300 ease-out';
  const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
  
  // تدرج Hero: أخضر/أصفر فاتح
  const bgGradientHero = isDark ? 'linear-gradient(135deg, #1f2937, #064e3b33)' : 'linear-gradient(135deg, #d9f99d, #a7f3d0)';
  // تدرج الأمان: أخضر قوي
  const bgGradientSafety = isDark ? 'linear-gradient(90deg, #1f2937, #059669)' : 'linear-gradient(90deg, #34d399, #10b981)';

  // اللون الثانوي للأيقونات الطبية (أحمر)
  const secondaryAccent = 'text-red-600 dark:text-red-400'; 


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
        <title>{t(titleData)} - MasrCure</title>
        <meta name="description" content={t(description)} />
      </Helmet>

      <ServicePageLayout title={titleData} icon={Users}>

        {/* 1. Hero Section - (Green Base) */}
        <div className={`relative p-8 md:p-16 rounded-[30px] mb-20 text-center overflow-hidden border ${borderClass} shadow-2xl`}
             style={{ background: bgGradientHero }}>
          <div className="relative z-10 flex flex-col items-center">
            <Users className={`mx-auto w-24 h-24 mb-6 ${accentColor}`} strokeWidth={1.5} />
            <h1 className={`text-4xl md:text-6xl font-extrabold mb-4 ${headingColor} leading-tight`}>
              {t(titleData)}
            </h1>
            <p className={`text-lg md:text-2xl mb-10 font-light max-w-4xl mx-auto ${textColor} opacity-90`}>
              {t(description)}
            </p>
            <button 
              className={`py-4 px-12 rounded-full text-xl font-bold ${btnClass}`}
              onClick={scrollToContact}
            >
              {t({ en: 'Request Nursing Consultation Now', ar: 'اطلب استشارة تمريض فورية' })}
            </button>
          </div>
        </div>

        {/* 2. Motivational & Value Proposition Card (WOW Element) */}
        <div className={`mb-20 p-8 md:p-12 rounded-[30px] shadow-3xl text-center`}
             style={{ background: bgGradientSafety }}>
            <Shield className="w-10 h-10 text-white mx-auto mb-4 opacity-80" fill="currentColor" />
            <p className="text-xl md:text-3xl font-light italic text-white leading-relaxed">
                {t({ en: "Sleep easy knowing your loved one is under expert medical supervision, 24 hours a day, in the safest place possible: home.", ar: "ارتاح ونام مرتاح البال إن اللي بتحبه في أمان وتحت إشراف طبي خبير 24 ساعة، في أسلم مكان: البيت." })}
            </p>
        </div>


        {/* 3. Key Nursing Services Grid */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t(services.title)}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.points.map((s, i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-lg transition-transform duration-500 transform hover:scale-[1.05] border ${borderClass} ${cardBg} transform hover:-translate-y-2 hover:shadow-2xl`}>
                <s.icon className={`w-10 h-10 mb-3 ${accentColor}`} strokeWidth={1.5} />
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(s.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t({ en: s.title.en, ar: s.ar })}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* 4. How It Works - Step-by-Step (Green) */}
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

        {/* 5. FAQ Accordion (Green) */}
        <div className={`${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} mb-20`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>
            {t({ en: 'Frequently Asked Questions', ar: 'أسئلة عن رعاية التمريض 24 ساعة' })}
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

        {/* 6. Contact/Booking Section (Green) */}
        <div ref={contactRef} id="contact-booking" className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} text-center`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-6 ${headingColor}`}>
            {t({ en: 'Secure Continuous Care Today', ar: 'جاهز تحجز رعاية التمريض الخبيرة؟' })}
          </h2>
          <p className={`text-lg md:text-xl mb-8 ${textColor} opacity-90`}>{t({ en: 'Call or message us on WhatsApp to schedule your consultation.', ar: 'اتصل بينا أو ابعتلنا على واتساب عشان تحدد ميعادك.' })}</p>
          <div className="flex flex-col md:flex-row justify-center gap-4 max-w-xl mx-auto">
            {/* Call Button */}
            <a href={`tel:${CONTACT_PHONE}`} className={`px-8 py-4 rounded-full font-bold ${btnClass} flex items-center justify-center`}>
                <Phone className="w-5 h-5 me-2" />
                {t({ en: 'Call Now', ar: 'اتصل دلوقتي' })}
            </a>
            {/* WhatsApp Button */}
            <a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer" className={`px-8 py-4 rounded-full font-bold ${btnClass} flex items-center justify-center`}>
                <Handshake className="w-5 h-5 me-2" />
                {t({ en: 'Book via WhatsApp', ar: 'احجز على واتساب' })}
            </a>
          </div>
        </div>

      </ServicePageLayout>

      {/* Sticky Book Now Button (Green & Responsive) */}
      {isSticky && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-11/12 md:w-auto">
          <a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer" className={`w-full block text-center px-8 py-4 rounded-full text-lg font-bold ${btnClass} shadow-2xl shadow-green-500/50 animate-pulse`}>
            {t({ en: 'Book 24/7 Nursing Care', ar: 'احجز رعاية التمريض 24 ساعة' })}
          </a>
        </div>
      )}

    </div>
  );
};

export default NursingCarePageConsistent;