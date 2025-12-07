import React from "react";
import { Helmet } from "react-helmet";
import PageTransition from "@/components/PageTransition";
import Testimonials from "@/components/Testimonials";

const TestimonialsPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>MasrCure - آراء العملاء وتجاربهم | Patient Testimonials</title>
        <meta
          name="description"
          content="اطلع على آراء عملاء MasrCure وتجاربهم مع خدمات الرعاية الطبية المنزلية. اكتشف مدى جودة الرعاية والخدمات التي يقدمها فريق MasrCure الطبي المتنقل."
        />
      </Helmet>
      <div className="pt-16">
        <Testimonials />
      </div>
    </PageTransition>
  );
};

export default TestimonialsPage;
