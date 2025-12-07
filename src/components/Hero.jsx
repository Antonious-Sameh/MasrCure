import React from "react";
import { motion } from "framer-motion";
import { Calendar, Phone, ArrowDown, Shield, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

// Floating Shapes for Glass Effect
const FloatingShape = ({ className, delay, duration }) => (
  <motion.div
    className={`absolute rounded-full ${className}`}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: [0, 0.3, 0], scale: [0.8, 1.2, 0.8], y: [0, -20, 0] }}
    transition={{
      duration: duration || 12,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay || 0,
      repeatType: "reverse",
    }}
  />
);

// Trust Tag
const TrustTag = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="
      inline-flex items-center px-4 py-2
      bg-emerald-500/10 dark:bg-emerald-400/10
      text-emerald-700 dark:text-emerald-300
      font-medium text-sm rounded-full border border-emerald-500/30
      mx-auto lg:mx-0
    "
  >
    <Shield className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-emerald-500" />
    {children}
  </motion.div>
);

const Hero = () => {
  const { t } = useLanguage();
  const emergencyPhoneNumber = "01016419117";

  const ctaButtonVariants = {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-24 bg-slate-50 dark:bg-slate-900">

      {/* Background Gradient + Glass */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/70 via-white/50 to-indigo-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-900/20 -z-10 backdrop-blur-sm"></div>

      {/* Floating Shapes */}
      <FloatingShape className="w-36 h-36 bg-emerald-200/40 dark:bg-emerald-700/10 top-1/4 left-1/4" duration={12} />
      <FloatingShape className="w-28 h-28 bg-lime-200/40 dark:bg-lime-700/10 top-3/4 right-1/4" duration={15} delay={2} />
      <FloatingShape className="w-52 h-52 bg-amber-200/40 dark:bg-amber-700/10 top-10 right-1/3" duration={18} delay={4} />

      <div className="container mx-auto px-5 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left space-y-6"
          >
            <TrustTag>
              {t({ en: "15 Years of Certified Excellence", ar: "أكتر من 15 سنة خبرة معتمدة" })}
            </TrustTag>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {t({ en: "Healthcare That Comes To You.", ar: "خدمة طبية لحد باب بيتك." })}
            </h1>

            <p className="text-lg md:text-xl text-gray-700 dark:text-slate-300 max-w-xl mx-auto lg:mx-0">
              {t({
                en: "Don't worry about clinics. We bring the best medical expertise right to your comfort zone.",
                ar: "ريح بالك من المشاوير! بنجيبلك أحسن دكتور ورعاية كاملة لحد عندك.",
              })}
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

              <motion.div variants={ctaButtonVariants} initial="initial" animate="animate">
                <Button
                  size="lg"
                  asChild
                  className="bg-emerald-600 text-white text-lg px-8 py-6 rounded-xl shadow-lg hover:bg-emerald-700 transform transition-all"
                >
                  <Link to="/appointments">
                    <Calendar className="mr-3 rtl:ml-3 rtl:mr-0 h-5 w-5" />
                    {t({ en: "Schedule a Visit", ar: "احجز موعد كشف" })}
                  </Link>
                </Button>
              </motion.div>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-emerald-600 dark:text-emerald-400 border-emerald-400 text-lg px-8 py-6 rounded-xl"
              >
                <a href={`tel:${emergencyPhoneNumber}`}>
                  <Phone className="mr-3 rtl:ml-3 rtl:mr-0 h-5 w-5" />
                  {t({ en: "Emergency Call (24/7)", ar: "📞 اتصل بالطوارئ (24/7)" })}
                </a>
              </Button>

            </div>
          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[85%] sm:w-[70%] lg:w-full">
              <img
                src="https://images.unsplash.com/photo-1690908995443-13e89be49f55"
                className="rounded-3xl shadow-2xl w-full object-cover"
                alt="Home care"
              />

              {/* Experience card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.5 }}
                className="
                  absolute bottom-[-25px] left-1/2 -translate-x-1/2
                  bg-white/90 dark:bg-slate-800/90
                  p-4 rounded-2xl shadow-lg
                  flex items-center gap-3 w-[260px]
                "
              >
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-lime-700 rounded-full flex items-center justify-center text-white shadow-lg">
                  <Gavel className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-slate-300">
                    {t({ en: "Experience since", ar: "خبرة من" })}
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {t({ en: "15+ Years", ar: "أكتر من 15 سنة" })}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* arrow down */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 p-3 rounded-full bg-emerald-500/10"
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ArrowDown className="w-6 h-6 text-emerald-600" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
