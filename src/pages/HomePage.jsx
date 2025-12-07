import React from "react";
import { Helmet } from "react-helmet";
import PageTransition from "@/components/PageTransition";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";

const HomePage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>
          MasrCure - خدمات طبية منزلية وأجهزة طبية في مصر | الصفحة الرئيسية
        </title>
        <meta
          name="description"
          content="MasrCure يقدم خدمات طبية منزلية شاملة، تشمل العلاج الطبيعي، التمريض، الاختبارات، ورعاية كبار السن في مصر. احجز الآن مع فريق MasrCure الطبي المتنقل."
        />
      </Helmet>
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Contact />
    </PageTransition>
  );
};

export default HomePage;
