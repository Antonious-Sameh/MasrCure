import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Testimonials = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: { en: "Mona Adel", ar: "منى عادل" },
      condition: { en: "Home Nursing Visit", ar: "زيارة تمريض منزلية" },
      rating: 5,
      text: {
        en: "Honestly the team is very respectful and fast. They came on time, handled my mother gently, and explained everything clearly. Thank you so much.",
        ar: "بصراحة الفريق محترم جداً وسريع. جم في المعاد واتعاملوا مع والدتي بمنتهى الهدوء والاحترام، وشرحوا كل حاجة. شكراً ليكم بجد.",
      },
    },
    {
      name: { en: "Mahmoud Farouk", ar: "محمود فاروق" },
      condition: { en: "Vital Signs Check", ar: "قياس الضغط والسكر" },
      rating: 5,
      text: {
        en: "Great service. My father felt very comfortable with them. They were patient and didn’t rush at all. Really appreciate their effort.",
        ar: "خدمة ممتازة. والدي ارتاح معاهم جداً. صبورين وممشيشوا الدنيا بسرعة ولا حاجة. مجهود محترم والله.",
      },
    },
    {
      name: { en: "Sara Ibrahim", ar: "سارة إبراهيم" },
      condition: { en: "Cannula Insertion", ar: "تركيب كانيولا" },
      rating: 5,
      text: {
        en: "Very skilled team. The cannula was inserted from the first try without any pain. Highly recommend.",
        ar: "فريق شاطر جداً. ركبوا الكانيولا من أول مرة ومن غير أي ألم تقريباً. بجد أنصح بيهم.",
      },
    },
    {
      name: { en: "Omar Nasr", ar: "عمر نصر" },
      condition: { en: "Pediatric Follow-up", ar: "متابعة للأطفال" },
      rating: 5,
      text: {
        en: "The team treated my kids kindly and explained everything to us. They even followed up after the visit. Very professional.",
        ar: "الفريق اتعامل مع ولادي بذوق وشرحوا كل حاجة لينا. وكمان اتواصلوا بعد الزيارة يطمنوا. بجد ناس محترفة.",
      },
    },
    {
      name: { en: "Reem Tarek", ar: "ريم طارق" },
      condition: { en: "Home Injection", ar: "حقنة في البيت" },
      rating: 5,
      text: {
        en: "I loved how clean and organized they are. They sanitized everything before starting and were very polite. Definitely calling them again.",
        ar: "عجبني قوي النظام والنضافة. عقموا كل حاجة قبل ما يبدأوا وكانوا في منتهى الذوق. أكيد هطلبهم تاني.",
      },
    },
    {
      name: { en: "Youssef Adel", ar: "يوسف عادل" },
      condition: { en: "Home Lab Sample", ar: "سحب عينة من البيت" },
      rating: 5,
      text: {
        en: "Super convenient service. They came early in the morning and took the sample smoothly. Results came fast too.",
        ar: "خدمة مريحة جداً. جم بدري الصبح وسحبوا العينة بسهولة ومن غير أي توتر. والنتيجة وصلت بسرعة كمان.",
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-br from-teal-50 to-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            {t({ en: "Patient Testimonials", ar: "الناس بتقول عننا إيه" })}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t({
              en: "Hear what our patients have to say about their experience",
              ar: "اسمع من مرضانا اللي جربوا خدمتنا بنفسهم",
            })}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-lg flex flex-col border-t-4 border-teal-400"
            >
              <div className="flex items-center justify-between mb-4">
                <Quote className="h-12 w-12 text-teal-200" />
                <div className="flex space-x-1 rtl:space-x-reverse">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
                "{t(testimonial.text)}"
              </p>
              <div className="border-t border-gray-200 pt-5 mt-auto">
                <p className="font-bold text-gray-800">{t(testimonial.name)}</p>
                <p className="text-sm text-teal-600 font-medium">
                  {t(testimonial.condition)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-4 rounded-full shadow-lg">
            <p className="text-2xl font-bold">
              {t({ en: "1000+ Happy Patients", ar: "أكتر من 1000 مريض سعيد" })}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
