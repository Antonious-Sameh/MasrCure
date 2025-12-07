import React from "react";
import { Helmet } from "react-helmet";
import PageTransition from "@/components/PageTransition";
import Contact from "@/components/Contact";

const ContactPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>MasrCure - اتصل بينا | Contact Us</title>
        <meta
          name="description"
          content="تواصل مع فريق MasrCure الطبي المتنقل. اعرف معلومات الاتصال بنا وأرسل رسالة من خلال نموذج الاتصال الخاص بنا للحصول على أفضل رعاية منزلية."
        />
      </Helmet>
      <div className="pt-16">
        <Contact />
      </div>
    </PageTransition>
  );
};

export default ContactPage;
