import React from "react";
import { Helmet } from "react-helmet";
import PageTransition from "@/components/PageTransition";
import About from "@/components/About";

const AboutPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>MasrCure - فريقنا الطبي وخبرتنا | عن فريقنا</title>
        <meta
          name="description"
          content="تعرف على فريق MasrCure الطبي، خبراته ومؤهلاته، ومهمتنا لتقديم أفضل رعاية طبية منزلية في مصر. احجز الآن مع فريق MasrCure الطبي المتنقل."
        />
      </Helmet>
      <div className="pt-16">
        <About />
      </div>
    </PageTransition>
  );
};

export default AboutPage;
