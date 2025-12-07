import React from "react";
import { Helmet } from "react-helmet";
import PageTransition from "@/components/PageTransition";
import Services from "@/components/Services";

const ServicesPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>
          MasrCure - خدمات طبية منزلية وأجهزة طبية في مصر | خدماتنا الطبية
        </title>
        <meta
          name="description"
          content="اكتشف خدمات MasrCure الطبية المنزلية، بما في ذلك العلاج الطبيعي، التمريض، الاختبارات، ورعاية كبار السن في مصر. احجز الآن مع فريق MasrCure الطبي المتنقل."
        />
      </Helmet>
      <div className="pt-16">
        <Services />
      </div>
    </PageTransition>
  );
};

export default ServicesPage;
