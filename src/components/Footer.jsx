import React from "react";
import {
  HeartPulse,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "@/assets/logo.png";

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { path: "/", label: { en: "Home", ar: "الرئيسية" } },
    { path: "/about", label: { en: "About", ar: "عن الفريق" } },
    { path: "/services", label: { en: "Services", ar: "الخدمات" } },
    { path: "/appointments", label: { en: "Appointments", ar: "الحجوزات" } },
    {
      path: "/testimonials",
      label: { en: "Testimonials", ar: "آراء العملاء" },
    },
    { path: "/contact", label: { en: "Contact", ar: "اتصل بينا" } },
  ];

  const socialLinks = [
    { icon: Facebook, name: "Facebook", link: "https://www.facebook.com/profile.php?id=61583280368361" },
    {
      icon: MessageCircle,
      name: "WhatsApp",
      link: "https://wa.me/201016419117",
    },
    { icon: Instagram, name: "Instagram", link: "https://instagram.com" },
    { icon: Linkedin, name: "LinkedIn", link: "https://linkedin.com" },
  ];

  return (
    <footer className="bg-gray-800 dark:bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <motion.img
                src={Logo}
                alt="MasrCure Logo"
                className="w-28 h-28 object-contain"
                initial={{ scale: 1 }}
                animate={{ scale: 1.05 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "mirror",
                }}
              />
              <span className="text-3xl font-bold">
                {t({ en: "MasrCure", ar: "مصر كيور" })}
              </span>
            </div>
            <p className="text-gray-400 dark:text-slate-400 mb-4">
              {t({
                en: "Mobile medical team providing home healthcare services.",
                ar: "فريق طبي متنقل يقدم خدمات الرعاية الصحية المنزلية.",
              })}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 dark:text-slate-400 hover:text-teal-400 transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-teal-500 pb-2 inline-block">
              {t({ en: "Quick Links", ar: "روابط سريعة" })}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 dark:text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-teal-500 pb-2 inline-block">
              {t({ en: "Clinic Hours", ar: "ساعات العمل" })}
            </h3>
            <ul className="space-y-2 text-gray-400 dark:text-slate-400">
              <li>
                {t({ en: "Open 7 days a week", ar: "متاح 7 أيام في الأسبوع" })}
              </li>
              <li>{t({ en: "Daily Service", ar: "خدمة يومية" })}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-teal-500 pb-2 inline-block">
              {t({ en: "Contact Info", ar: "بيانات التواصل" })}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <Phone className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400 dark:text-slate-400">
                  01016419117
                </span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <Mail className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400 dark:text-slate-400">
                  masrcure@gmail.com
                </span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400 dark:text-slate-400">
                  {t({
                    en: "Mobile Service in Egypt",
                    ar: "خدمة متنقلة في مصر",
                  })}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 dark:border-slate-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 dark:text-slate-500 text-sm">
              © {new Date().getFullYear()}{" "}
              {t({
                en: "MasrCure. All rights reserved.",
                ar: "مصر كيور. كل الحقوق محفوظة.",
              })}
            </p>
            <div className="flex space-x-6 rtl:space-x-reverse text-sm text-gray-400 dark:text-slate-500">
              <Link to="#" className="hover:text-teal-400 transition-colors">
                {t({ en: "Privacy Policy", ar: "سياسة الخصوصية" })}
              </Link>
              <Link to="#" className="hover:text-teal-400 transition-colors">
                {t({ en: "Terms of Service", ar: "شروط الخدمة" })}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
