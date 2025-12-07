import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Stethoscope, MessageCircle, Hospital } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/components/ui/use-toast';

// مفاتيح لسهولة المقارنة
const HOME_VISIT_KEY_EN = 'Home Visits';
const HOME_VISIT_KEY_AR = 'الكشوفات المنزلية';

const Booking = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  
  // تعريف قائمة الخدمات الرئيسية
  const services = [
    { en: 'Home Physical Therapy', ar: 'علاج طبيعي منزلي' },
    { en: '24-Hour Nursing Care', ar: 'تمريض على مدار 24 ساعة' },
    { en: 'Home Tests & Analysis', ar: 'فحوصات وتحاليل منزلية' },
    { en: 'Elderly Care & Home Visits', ar: 'رعاية كبار السن' },
    { en: 'Psychological Therapy Services', ar: 'خدمات العلاج النفسي' },
    { en: HOME_VISIT_KEY_EN, ar: HOME_VISIT_KEY_AR } // الكشوفات المنزلية
  ];

  // تعريف التخصصات المطلوبة (القائمة الجديدة المشروطة)
  const specialties = [
    { en: 'Pediatrician', ar: 'دكتور أطفال' },
    { en: 'OB-GYN', ar: 'نسا وتوليد' },
    { en: 'ENT (Ear, Nose, Throat)', ar: 'أنف وأذن وحنجرة' },
    { en: 'Cardiology', ar: 'قلب' },
    { en: 'Ophthalmology', ar: 'عيون' },
    { en: 'Psychological Therapy', ar: 'نفسي' },
    { en: 'Dermatology', ar: 'جلدية' },
    { en: 'Emergency & Critical Care', ar: 'طوارئ وحالات حرجة' },
    { en: 'Cardiac Surgery', ar: 'جراحة قلب' },
    { en: 'Gastroenterology', ar: 'جهاز هضمي' },
    { en: 'Nephrology', ar: 'كلى' },
    { en: 'Endocrinology', ar: 'غدد صماء' },
    { en: 'Rheumatology', ar: 'روماتيزم' },
    { en: 'General Surgery', ar: 'جراحة عامة' },
    { en: 'Orthopedics', ar: 'عظام' },
    { en: 'Neurology', ar: 'مخ وأعصاب' },
    { en: 'Urology', ar: 'مسالك بولية' }
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    subService: '', // <--- تم إضافة حقل التخصص الفرعي
    message: ''
  });

  // تحديد ما إذا كانت الخدمة المختارة هي "الكشوفات المنزلية"
  const isHomeVisitSelected = formData.service === t({ en: HOME_VISIT_KEY_EN, ar: HOME_VISIT_KEY_AR });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => {
      const newData = { ...prevData, [name]: value };
      
      // إعادة تعيين التخصص الفرعي إذا تغيرت الخدمة الأساسية بعيداً عن "الكشوفات المنزلية"
      if (name === 'service' && value !== t({ en: HOME_VISIT_KEY_EN, ar: HOME_VISIT_KEY_AR })) {
        newData.subService = '';
      }
      return newData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // التحقق من البيانات المطلوبة (وإضافة شرط التخصص الفرعي إذا تم اختيار "الكشوفات المنزلية")
    if (
      !formData.name || 
      !formData.phone || 
      !formData.date || 
      !formData.time ||
      (isHomeVisitSelected && !formData.subService) 
    ) {
      toast({
        title: t({ en: 'Missing Information', ar: 'فيه بيانات ناقصة' }),
        description: t({ 
          en: 'Please fill in all required fields, including the medical specialty if you chose Home Visits.', 
          ar: 'لو سمحت، املأ كل الخانات المطلوبة، بما في ذلك التخصص الطبي إذا اخترت الكشوفات المنزلية.' 
        }),
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: t({ en: 'Redirecting to WhatsApp', ar: 'جاري تحويلك إلى واتساب' }),
      description: t({ 
        en: 'Please send the pre-filled message to confirm your booking.', 
        ar: 'من فضلك أرسل الرسالة الجاهزة لتأكيد حجزك.' 
      }),
    });

    // دمج الخدمة والتخصص في نص واحد للرسالة
    let fullServiceText = formData.service;
    if (isHomeVisitSelected && formData.subService) {
      fullServiceText += ` (تخصص: ${formData.subService})`;
    }
    
    const serviceText = fullServiceText ? ` للخدمة: ${fullServiceText}` : '';
    const messageText = formData.message ? `\nملاحظات: ${formData.message}` : '';

    const preWrittenMessage = `السلام عليكم،\nأنا عايز أحجز موعد.\n\nالاسم: ${formData.name}\nرقم التليفون: ${formData.phone}\nالتاريخ: ${formData.date}\nالساعة: ${formData.time}${serviceText}${messageText}`;
    
    const whatsappUrl = `https://wa.me/201016419117?text=${encodeURIComponent(preWrittenMessage)}`;

    window.open(whatsappUrl, '_blank');

    // إعادة تعيين الحقول
    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '',
      service: '',
      subService: '', // <--- إعادة تعيين التخصص الفرعي
      message: ''
    });
  };

  return (
    <section id="booking" className="py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-slate-100 mb-4">
            {t({ en: 'Book Your Home Visit', ar: 'احجز زيارتك المنزلية' })}
          </h2>
          <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">
            {t({
              en: 'Fill out the form and we will contact you via WhatsApp to confirm.',
              ar: 'املأ الفورم وهنتواصل معاك على واتساب عشان نأكد الحجز.'
            })}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-gradient-to-br from-teal-600 to-teal-800 p-8 rounded-2xl text-white shadow-xl"
          >
            <h3 className="text-3xl font-bold mb-6">
              {t({ en: 'Why Book With Us?', ar: 'ليه تحجز معانا؟' })}
            </h3>
            <div className="space-y-6">
              {[
                { icon: Calendar, title: { en: 'Flexible Scheduling', ar: 'مواعيد مرنة' }, desc: { en: 'Choose a time that works best for you.', ar: 'اختار الوقت اللي يناسبك بكل سهولة.' } },
                { icon: Clock, title: { en: 'Quick Confirmation', ar: 'تأكيد سريع' }, desc: { en: 'We confirm your appointment via WhatsApp.', ar: 'بنأكد حجزك على واتساب في أسرع وقت.' } },
                { icon: Stethoscope, title: { en: 'Expert Care', ar: 'رعاية متخصصة' }, desc: { en: 'Receive personalized attention from our team.', ar: 'هتاخد اهتمام شخصي من فريقنا الطبي.' } }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{t(item.title)}</h4>
                    <p className="text-teal-100">{t(item.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-white/10 rounded-xl">
              <p className="text-sm text-teal-100 mb-2">{t({ en: 'Working Hours', ar: 'ساعات العمل' })}</p>
              <p className="text-lg font-semibold">{t({ en: 'Open 7 days a week, daily service', ar: 'متاح 7 أيام في الأسبوع، خدمة يومية' })}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl"
          >
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center space-x-2 rtl:space-x-reverse"><User className="h-4 w-4" /><span>{t({ en: 'Full Name', ar: 'الاسم بالكامل' })} *</span></Label>
                <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder={t({ en: 'Your full name', ar: 'اكتب اسمك هنا' })} required className="dark:bg-slate-700 dark:border-slate-600" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center space-x-2 rtl:space-x-reverse"><Phone className="h-4 w-4" /><span>{t({ en: 'Phone Number', ar: 'رقم الموبايل' })} *</span></Label>
                <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder={t({ en: 'e.g., 01012345678', ar: 'مثال: 01012345678' })} required className="dark:bg-slate-700 dark:border-slate-600" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date" className="flex items-center space-x-2 rtl:space-x-reverse"><Calendar className="h-4 w-4" /><span>{t({ en: 'Preferred Date', ar: 'التاريخ المناسب' })} *</span></Label>
                  <Input id="date" name="date" type="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} required className="dark:bg-slate-700 dark:border-slate-600" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time" className="flex items-center space-x-2 rtl:space-x-reverse"><Clock className="h-4 w-4" /><span>{t({ en: 'Preferred Time', ar: 'الوقت المناسب' })} *</span></Label>
                  <Input id="time" name="time" type="time" value={formData.time} onChange={handleChange} required className="dark:bg-slate-700 dark:border-slate-600" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="service" className="flex items-center space-x-2 rtl:space-x-reverse"><Stethoscope className="h-4 w-4" /><span>{t({ en: 'Service Type', ar: 'نوع الخدمة' })}</span></Label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-700 dark:border-slate-600">
                  <option value="">{t({ en: 'Select a service (optional)', ar: 'اختار خدمة (اختياري)' })}</option>
                  {services.map((service, index) => (<option key={index} value={t(service)}>{t(service)}</option>))}
                </select>
              </div>
              
              {/* <--- حقل التخصص الفرعي المشروط الجديد ---> */}
              {isHomeVisitSelected && (
                <div className="space-y-2">
                  <Label htmlFor="subService" className="flex items-center space-x-2 rtl:space-x-reverse"><Hospital className="h-4 w-4" /><span>{t({ en: 'Medical Specialty', ar: 'التخصص الطبي' })} *</span></Label>
                  <select 
                    id="subService" 
                    name="subService" 
                    value={formData.subService} 
                    onChange={handleChange} 
                    required 
                    className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-700 dark:border-slate-600"
                  >
                    <option value="">{t({ en: 'Select a specialty', ar: 'اختار التخصص المطلوب' })}</option>
                    {specialties.map((specialty, index) => (<option key={index} value={t(specialty)}>{t(specialty)}</option>))}
                  </select>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="message" className="flex items-center space-x-2 rtl:space-x-reverse"><MessageSquare className="h-4 w-4" /><span>{t({ en: 'Additional Notes', ar: 'ملاحظات إضافية' })}</span></Label>
                <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder={t({ en: 'Any specific concerns?', ar: 'عندك أي استفسارات تانية؟' })} rows={4} className="dark:bg-slate-700 dark:border-slate-600" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                <MessageCircle className="mr-2 h-5 w-5 rtl:ml-2 rtl:mr-0" />
                {t({ en: 'Book via WhatsApp', ar: 'احجز عبر واتساب' })}
              </Button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Booking;