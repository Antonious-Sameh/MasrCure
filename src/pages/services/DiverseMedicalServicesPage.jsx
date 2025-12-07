import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import {
  Stethoscope, Home, HeartPulse, Syringe, Baby, Ear, Eye, Brain, Bone, Shield, BriefcaseMedical,
  CalendarCheck, UserCheck, ClipboardList, ChevronDown, Quote, Star, Phone, Mail,
} from 'lucide-react';
import ServicePageLayout from './ServicePageLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

const HomeVisitsPageUltimateReady = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [openFAQ, setOpenFAQ] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const contactRef = useRef(null); 

  const toggleFAQ = (index) => setOpenFAQ(openFAQ === index ? null : index);

  const CONTACT_PHONE = "01016419117";
  const CONTACT_EMAIL = "masrcure@gmail.com";
  const BOOKING_LINK = "https://wa.me/201016419117"; 

  const title = { en: 'Your Health, Our Home Care Experts', ar: 'دكتورك لحد باب البيت... رعاية على أعلى مستوى' };
  const description = { en: 'Experience unparalleled medical care at your doorstep. Our certified specialists offer comprehensive home visits across diverse specialties, ensuring your comfort and well-being.', ar: 'انسى زحمة العيادات والمستشفيات! متخصصين معتمدين هيوصلوا لحد عندك، عشان صحتك وراحتك هما أهم حاجة عندنا.' };

  const specialties = [
    { icon: Baby, title: { en: 'Pediatrics', ar: 'دكاترة أطفال' }, desc: { en: 'Specialized care for all ages.', ar: 'رعاية خاصة لكل الأعمار.' } },
    { icon: HeartPulse, title: { en: 'Cardiology', ar: 'قلب' }, desc: { en: 'Expert heart health monitoring.', ar: 'متابعة صحة القلب على أصولها.' } },
    { icon: Syringe, title: { en: 'Gynecology & Obstetrics', ar: 'نساء وتوليد' }, desc: { en: 'Comprehensive women’s health.', ar: 'خدمات شاملة لصحة كل سيدة.' } },
    { icon: Ear, title: { en: 'ENT', ar: 'أنف وأذن وحنجرة' }, desc: { en: 'Solutions for ear, nose, throat issues.', ar: 'حل مشاكل الأنف والودان والحلق.' } },
    { icon: Eye, title: { en: 'Ophthalmology', ar: 'عيون' }, desc: { en: 'Vision care and eye health.', ar: 'اهتمام بالنظر وصحة عينك.' } },
    { icon: Brain, title: { en: 'Neurology', ar: 'مخ وأعصاب' }, desc: { en: 'Managing brain and nerve conditions.', ar: 'علاج ومتابعة حالات المخ والأعصاب.' } },
    { icon: Bone, title: { en: 'Orthopedics', ar: 'عظام' }, desc: { en: 'Bone and joint health support.', ar: 'دعم كامل لصحة العظام والمفاصل.' } },
    { icon: Shield, title: { en: 'Dermatology', ar: 'جلدية' }, desc: { en: 'Expert skin condition treatments.', ar: 'علاج احترافي لكل مشاكل الجلد.' } },
    { icon: BriefcaseMedical, title: { en: 'Emergency', ar: 'حالات طوارئ' }, desc: { en: 'Immediate response for urgent care.', ar: 'استجابة سريعة جداً للحالات الحرجة.' } },
  ];

  const steps = [
    { icon: CalendarCheck, title: { en: 'Schedule with Ease', ar: 'احجز بكل سهولة' }, desc: { en: 'Book your visit online or by phone in minutes.', ar: 'حدّد ميعادك أونلاين أو بالتليفون في كام دقيقة.' } },
    { icon: UserCheck, title: { en: 'Expert Confirmation', ar: 'تأكيد الدكتور' }, desc: { en: 'We confirm your specialist and visit details promptly.', ar: 'بنأكد عليك اسم الدكتور المتخصص وتفاصيل الزيارة فوراً.' } },
    { icon: Stethoscope, title: { en: 'Receive Home Care', ar: 'الكشف هيتم في بيتك' }, desc: { en: 'Our doctor arrives fully equipped for your consultation.', ar: 'دكتورنا هيوصل مجهز بكل الأدوات اللازمة للفحص.' } },
    { icon: ClipboardList, title: { en: 'Seamless Follow-up', ar: 'متابعة أول بأول' }, desc: { en: 'Access reports, prescriptions, and follow-up plans digitally.', ar: 'التقارير والروشتة وخطة المتابعة بتوصلك رقمياً على طول.' } },
  ];

  const benefits = [
    { icon: Home, title: { en: 'Ultimate Comfort & Privacy', ar: 'راحة وخصوصية مفيش زيها' }, desc: { en: 'Receive top-tier medical care in the familiarity of your home.', ar: 'تاخد أحسن رعاية طبية وأنت مرتاح في بيتك.' } },
    { icon: Stethoscope, title: { en: 'Access to Elite Specialists', ar: 'أحسن الدكاترة المتخصصين' }, desc: { en: 'Connect with highly-qualified doctors across diverse fields.', ar: 'بنوفّرلك دكاترة مؤهلين في كل التخصصات مش دكتور عام.' } },
    { icon: Shield, title: { en: 'Enhanced Safety Protocols', ar: 'أمان وتطهير على أعلى مستوى' }, desc: { en: 'Minimizing exposure and ensuring a sterile environment.', ar: 'بنتجنب أي زحمة أو عدوى وبنضمن بيئة معقمة.' } },
    { icon: Phone, title: { en: '24/7 Rapid Response', ar: 'استجابة سريعة 24 ساعة' }, desc: { en: 'Emergency medical visits available day and night.', ar: 'زيارات طوارئ طبية متاحة ليل نهار عشان تطمّن.' } },
  ];

  const testimonials = [
    { name: 'أحمد م.', quote: { en: 'Exceptional service! The doctor was professional and caring. Highly recommend.', ar: 'خدمة فوق الممتازة! الدكتور كان محترف ومريح جداً. أنصح بيهم بشدة.' }, rating: 5 },
    { name: 'سارة ك.', quote: { en: 'Life-saver during my flu. So convenient and efficient.', ar: 'بجد منقذ في فترة تعبي. مريح جداً وموضوعي.' }, rating: 5 },
    { name: 'عمر ز.', quote: { en: 'The pediatric visit was fantastic. My child felt very comfortable.', ar: 'زيارة دكتور الأطفال كانت تحفة. ابني كان مرتاح جداً ومش خايف.' }, rating: 4 },
  ];

  const faq = [
    { q: { en: 'What areas do you cover?', ar: 'إيه المناطق اللي بتغطوها؟' }, a: { en: 'We cover all major cities and urban centers. Please check our booking page for specific service areas.', ar: 'بنغطي كل المدن الرئيسية والمناطق الحضرية. شوف صفحة الحجز عشان تعرف مناطق الخدمة بالظبط.' } },
    { q: { en: 'How quickly can a doctor arrive?', ar: 'الطبيب ممكن يوصل في قد إيه تقريباً؟' }, a: { en: 'For emergency cases, we aim for a rapid response within an hour. Scheduled visits depend on your preference.', ar: 'في حالات الطوارئ، هدفنا نوصل في خلال ساعة. الزيارات اللي بميعاد بتكون حسب الوقت اللي بتختاره.' } },
    { q: { en: 'Is virtual consultation an option?', ar: 'هل ممكن استشارة أونلاين؟' }, a: { en: 'Yes, we offer secure virtual consultations for follow-ups and non-urgent conditions.', ar: 'أيوه، بنوفّر استشارات أونلاين آمنة للمتابعة أو للحالات اللي مش مستعجلة.' } },
  ];

  const scrollToContact = () => { contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const headingColor = isDark ? 'text-white' : 'text-gray-900';
  const accentColor = 'text-green-600 dark:text-green-400'; 
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const btnClass = 'bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-500/30 transform hover:scale-105 transition-all duration-300 ease-out';
  const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
  const bgGradientHero = isDark ? 'linear-gradient(135deg, #1f2937, #064e3b33)' : 'linear-gradient(135deg, #d9f99d, #a7f3d0)';

  const renderStars = (rating) => Array(5).fill(0).map((_, i) => (
    <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
  ));

  return (
    <div className={`${bgColor} min-h-screen relative`}>
      <Helmet>
        <title>{t(title)} - MasrCure</title>
        <meta name="description" content={t(description)} />
      </Helmet>

      <ServicePageLayout title={title} icon={Stethoscope}>

        {/* Hero Section */}
        <div className={`relative p-8 md:p-16 rounded-[30px] mb-20 text-center overflow-hidden border ${borderClass} shadow-2xl`}
             style={{ background: bgGradientHero }}>
          <div className="relative z-10 flex flex-col items-center">
            <Stethoscope className={`mx-auto w-24 h-24 mb-6 ${accentColor}`} strokeWidth={1.5} />
            <h1 className={`text-4xl md:text-6xl font-extrabold mb-4 ${headingColor} leading-tight`}>{t(title)}</h1>
            <p className={`text-lg md:text-2xl mb-10 font-light max-w-4xl mx-auto ${textColor} opacity-90`}>{t(description)}</p>
            <button className={`py-4 px-12 rounded-full text-xl font-bold ${btnClass}`} onClick={scrollToContact}>
              {t({ en: 'Book Your Premium Visit Now', ar: 'احجز زيارتك المميزة دلوقتي' })}
            </button>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className={`group ${cardBg} p-8 rounded-3xl shadow-xl flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border ${borderClass}`}>
              <b.icon className={`w-12 h-12 mb-5 ${accentColor} group-hover:text-green-500 transition-colors duration-300`} strokeWidth={1.5} />
              <h3 className={`font-bold text-xl mb-3 ${headingColor}`}>{t(b.title)}</h3>
              <p className={`text-base ${textColor} opacity-80`}>{t(b.desc)}</p>
            </div>
          ))}
        </div>

        {/* Specialties Grid */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>{t({ en: 'Our Comprehensive Specializations', ar: 'التخصصات الطبية المتاحة' })}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {specialties.map((s, i) => (
              <div key={i} className={`p-5 rounded-2xl shadow-lg transition-transform duration-300 ease-in-out text-center cursor-pointer ${cardBg} border ${borderClass} transform hover:scale-105 hover:bg-green-50 dark:hover:bg-gray-700`}>
                <s.icon className={`mx-auto w-10 h-10 mb-4 ${accentColor}`} strokeWidth={1.5} />
                <h3 className={`font-semibold text-lg ${headingColor} mb-1`}>{t(s.title)}</h3>
                <p className={`text-sm ${textColor} opacity-70`}>{t(s.desc)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Steps Section */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>{t({ en: 'Your Journey to Home Health', ar: 'خطوات بسيطة عشان توصلك الرعاية' })}</h2>
          <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-green-200 dark:bg-green-700 hidden lg:block`} />
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10 group">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 relative bg-green-500 border-4 border-white dark:border-gray-800 shadow-xl shadow-green-500/30 transition-all duration-300 group-hover:scale-110`}>
                  <step.icon className="w-10 h-10 text-white" strokeWidth={2} />
                  <span className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm bg-white dark:bg-gray-900 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-600`}>{i + 1}</span>
                </div>
                <h3 className={`font-bold text-xl mb-2 ${headingColor}`}>{t(step.title)}</h3>
                <p className={`text-base ${textColor} opacity-80`}>{t(step.desc)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass}`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>{t({ en: 'What Our Patients Say', ar: 'رأي ناس جربت خدمتنا' })}</h2>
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

        {/* FAQ Section */}
        <div className={`${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} mb-20`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-12 text-center ${headingColor}`}>{t({ en: 'Your Questions, Our Answers', ar: 'أسئلة ممكن تكون بتفكر فيها' })}</h2>
          <div className="space-y-4">
            {faq.map((f, i) => (
              <div key={i} className={`rounded-2xl shadow-md transition-all duration-300 cursor-pointer overflow-hidden ${cardBg} border ${borderClass} ${openFAQ === i ? 'border-green-500 dark:border-green-400' : ''}`} onClick={() => toggleFAQ(i)}>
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

        {/* Contact Section */}
        <div ref={contactRef} className={`mb-20 ${cardBg} p-8 md:p-12 rounded-[30px] shadow-2xl border ${borderClass} text-center`}>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-6 ${headingColor}`}>{t({ en: 'Ready to Book Your Home Visit?', ar: 'جاهز تحجز زيارتك في البيت؟' })}</h2>
          <p className={`text-lg md:text-xl mb-8 ${textColor} opacity-90`}>{t({ en: 'Call or message us on WhatsApp to schedule your visit.', ar: 'اتصل بينا أو ابعتلنا على واتساب عشان تحدد ميعادك.' })}</p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href={`tel:${CONTACT_PHONE}`} className={`px-8 py-4 rounded-full font-bold ${btnClass}`}>{t({ en: 'Call Now', ar: 'اتصل دلوقتي' })}</a>
            <a href={BOOKING_LINK} target="_blank" className={`px-8 py-4 rounded-full font-bold ${btnClass}`}>{t({ en: 'Book via WhatsApp', ar: 'احجز على واتساب' })}</a>
          </div>
        </div>

        {/* Sticky Book Now Button */}
        {isSticky && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <a href={BOOKING_LINK} target="_blank" className={`px-8 py-4 rounded-full font-bold ${btnClass} shadow-2xl shadow-green-500/50 animate-bounce`}>
              {t({ en: 'Book Now', ar: 'احجز دلوقتي' })}
            </a>
          </div>
        )}
      </ServicePageLayout>
    </div>
  );
};

export default HomeVisitsPageUltimateReady;
