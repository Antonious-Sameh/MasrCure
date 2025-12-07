import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Heart, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const credentials = [
    {
      icon: GraduationCap,
      title: { en: "Education", ar: "التعليم" },
      description: {
        en: "MD from Cairo University, Specialized Training in Internal Medicine",
        ar: "دكتوراه من جامعة القاهرة، تدريب متخصص في الطب الباطني",
      },
    },
    {
      icon: Award,
      title: { en: "Certifications", ar: "الشهادات" },
      description: {
        en: "Board Certified, Member of Egyptian Medical Syndicate",
        ar: "معتمد من المجلس الطبي، عضو نقابة الأطباء المصرية",
      },
    },
    {
      icon: Users,
      title: { en: "Experience", ar: "الخبرة" },
      description: {
        en: "15+ Years Treating Patients with Care and Compassion",
        ar: "15+ سنة في علاج المرضى بعناية وتعاطف",
      },
    },
    {
      icon: Heart,
      title: { en: "Philosophy", ar: "فلسفتنا" },
      description: {
        en: "Patient-Centered Care with Evidence-Based Medicine",
        ar: "الرعاية اللي محورها المريض، وبنستخدم الطب القائم على الأدلة",
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={itemVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            {t({
              en: "About MasrCure - Mobile Medical Team",
              ar: "عن فريق مصر كيور الطبي المتنقل",
            })}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t({
              en: "A dedicated team providing exceptional healthcare with a personal touch",
              ar: "فريق شاطر ومكرسين وقتهم لتقديم رعاية صحية ممتازة بلمسة إنسانية",
            })}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl p-2 bg-gradient-to-br from-teal-100 to-violet-100">
              <img
                alt="Team MasrCure - Professional Medical Doctor"
                className="w-full h-auto object-cover rounded-2xl"
                src="https://images.unsplash.com/photo-1614579093335-b6ab37ddaace"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="space-y-6"
          >
            <motion.h3
              variants={itemVariants}
              className="text-3xl font-bold text-gray-800"
            >
              {t({
                en: "Committed to Your Health Journey",
                ar: "ملتزمين برحلتك الصحية من الألف للياء",
              })}
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              {t({
                en: "At MisrCure, we care about you like family. Our team is here to make sure you get the right care, at the right time, and in a way that feels personal and easy.",
                ar: "في مصر كيور إحنا نهتم بيك كأنك من العيلة. فريقنا موجود عشان يضمنلك الرعاية الصح في الوقت الصح وبطريقة شخصية وسهلة.",
              })}
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              {t({
                en: "With years of experience and a big love for helping people, we mix the latest medical know-how with a caring touch. Your health and comfort come first, always.",
                ar: "مع سنين خبرة وحب كبير لمساعدة الناس، بنخلط أحدث التطورات الطبية مع لمسة إنسانية. صحتك وراحتك دايمًا في الأول.",
              })}
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {credentials.map((credential) => (
            <motion.div
              key={credential.title.en}
              variants={itemVariants}
              className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-teal-100 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-full flex items-center justify-center mb-5 mx-auto">
                <credential.icon className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">
                {t(credential.title)}
              </h4>
              <p className="text-gray-600 text-sm">
                {t(credential.description)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
