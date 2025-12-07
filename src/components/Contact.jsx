import React, { useState } from "react";
import { motion } from "framer-motion";
// تم استخدام MessageCircle للأيقونة الجديدة
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      toast({
        title: t({ en: "Missing Information", ar: "فيه بيانات ناقصة" }),
        description: t({
          en: "Please fill in Name, Phone, and Message fields.",
          ar: "لو سمحت، املأ خانات الاسم ورقم الموبايل والرسالة.",
        }),
        variant: "destructive",
      });
      return;
    }

    toast({
      title: t({ en: "Redirecting to WhatsApp", ar: "جاري تحويلك إلى واتساب" }),
      description: t({
        en: "Please send the pre-filled message.",
        ar: "من فضلك أرسل الرسالة الجاهزة.",
      }),
    });

    const preWrittenMessage = `السلام عليكم،\nأنا ${formData.name} وعايز أتواصل معاكم بخصوص:\n"${formData.message}"\n\nرقمي للتواصل: ${formData.phone}`;
    const whatsappUrl = `https://wa.me/201016419117?text=${encodeURIComponent(
      preWrittenMessage
    )}`;

    window.open(whatsappUrl, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  }; // قائمة معلومات الاتصال (تم الحفاظ على التعديل الوظيفي لفصل الهاتف والواتساب)

  const contactInfo = [
    {
      icon: Phone,
      title: { en: "Call Us", ar: "اتصل بنا (مكالمة)" },
      value: "01016419117",
      link: "tel:+201016419117", // رابط المكالمة الهاتفية
    },
    {
      icon: MessageCircle,
      title: { en: "WhatsApp Chat", ar: "محادثة واتساب" },
      value: "01016419117",
      link: "https://wa.me/201016419117", // رابط محادثة واتساب
    },
    {
      icon: Mail,
      title: { en: "Email", ar: "الإيميل" },
      value: "masrcure@gmail.com",
      link: "mailto:masrcure@gmail.com",
    },
    {
      icon: MapPin,
      title: { en: "Service Area", ar: "منطقة الخدمة" },
      value: {
        en: "Mobile Service in Egypt",
        ar: "خدمة متنقلة في مصر",
      },
      link: "#",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900">
      {" "}
      <div className="container mx-auto px-4">
        {" "}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {" "}
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-slate-100 mb-4">
            {t({ en: "Get In Touch", ar: "تواصل معانا" })}{" "}
          </h2>{" "}
          <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">
            {" "}
            {t({
              en: "Have questions? Send us a message on WhatsApp for the fastest response.",
              ar: "عندك أي سؤال؟ ابعتلنا رسالة على واتساب عشان أسرع رد.",
            })}{" "}
          </p>{" "}
        </motion.div>{" "}
        <div className="grid lg:grid-cols-5 gap-12">
          {" "}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-2 space-y-8"
          >
            {" "}
            <div>
              {" "}
              <h3 className="text-3xl font-bold text-gray-800 dark:text-slate-100 mb-6">
                {" "}
                {t({ en: "Contact Information", ar: "بيانات التواصل" })}{" "}
              </h3>{" "}
              <div className="space-y-4">
                {" "}
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-4 rtl:space-x-reverse p-4 bg-teal-50 dark:bg-slate-800 rounded-xl hover:bg-teal-100 dark:hover:bg-slate-700 transition-colors group"
                    whileHover={{ scale: 1.03 }}
                  >
                    {/* الأيقونة باللون Teal الأصلي */}{" "}
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      {" "}
                      <info.icon className="h-6 w-6 text-white" />{" "}
                    </div>{" "}
                    <div>
                      {" "}
                      <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">
                        {t(info.title)}
                      </p>{" "}
                      <p className="text-lg font-semibold text-gray-800 dark:text-slate-200">
                        {" "}
                        {typeof info.value === "string"
                          ? info.value
                          : t(info.value)}{" "}
                      </p>{" "}
                    </div>{" "}
                  </motion.a>
                ))}{" "}
              </div>{" "}
            </div>{" "}
            <div className="rounded-2xl overflow-hidden shadow-lg h-80">
              {" "}
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=31.2357,30.0444,31.2457,30.0544&layer=mapnik&marker=30.0494,31.2407"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Service Area Map"
              ></iframe>{" "}
            </div>{" "}
          </motion.div>{" "}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }} // تم استعادة تدرج الخلفية الأصلي
            className="lg:col-span-3 bg-gradient-to-br from-teal-50 to-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl"
          >
            {" "}
            <motion.form onSubmit={handleSubmit} className="space-y-6">
              {" "}
              <h3 className="text-3xl font-bold text-gray-800 dark:text-slate-100 mb-6">
                {" "}
                {t({ en: "Send Us a Message", ar: "ابعتلنا رسالة" })}{" "}
              </h3>{" "}
              <div className="space-y-2">
                {" "}
                <Label htmlFor="contact-name">
                  {t({ en: "Your Name", ar: "اسمك" })} *
                </Label>{" "}
                <Input
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t({ en: "Enter your name", ar: "اكتب اسمك" })}
                  required
                  className="dark:bg-slate-700 dark:border-slate-600"
                />{" "}
              </div>{" "}
              <div className="grid md:grid-cols-2 gap-4">
                {" "}
                <div className="space-y-2">
                  {" "}
                  <Label htmlFor="contact-phone">
                    {t({ en: "Phone Number", ar: "رقم الموبايل" })} *
                  </Label>{" "}
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t({
                      en: "e.g., 01012345678",
                      ar: "مثال: 01012345678",
                    })}
                    required
                    className="dark:bg-slate-700 dark:border-slate-600"
                  />{" "}
                </div>{" "}
                <div className="space-y-2">
                  {" "}
                  <Label htmlFor="contact-email">
                    {t({
                      en: "Email Address (Optional)",
                      ar: "الإيميل (اختياري)",
                    })}
                  </Label>{" "}
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t({
                      en: "your@email.com",
                      ar: "your@email.com",
                    })}
                    className="dark:bg-slate-700 dark:border-slate-600"
                  />{" "}
                </div>{" "}
              </div>{" "}
              <div className="space-y-2">
                {" "}
                <Label htmlFor="contact-message">
                  {t({ en: "Your Message", ar: "رسالتك" })} *
                </Label>{" "}
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t({
                    en: "How can we help you?",
                    ar: "إزاي نقدر نساعدك؟",
                  })}
                  rows={6}
                  required
                  className="dark:bg-slate-700 dark:border-slate-600"
                />{" "}
              </div>
              {/* تم استعادة تدرج زر الواتساب الأصلي */}{" "}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                {" "}
                <MessageCircle className="mr-2 h-5 w-5 rtl:ml-2 rtl:mr-0" />{" "}
                {t({ en: "Send via WhatsApp", ar: "ابعت على واتساب" })}{" "}
              </Button>{" "}
            </motion.form>{" "}
          </motion.div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
};

export default Contact;
