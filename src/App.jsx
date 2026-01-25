import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import AppointmentsPage from "@/pages/AppointmentsPage";
import TestimonialsPage from "@/pages/TestimonialsPage";
import ContactPage from "@/pages/ContactPage";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FloatingChat from "@/components/FloatingChat"; // الشات الجديد
import ScrollToTop from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/toaster";

// Service Pages
import HomePhysicalTherapyPage from "@/pages/services/HomePhysicalTherapyPage";
import NursingCarePage from "@/pages/services/NursingCarePage";
import HomeTestsPage from "@/pages/services/HomeTestsPage";
import ElderlyCarePage from "@/pages/services/ElderlyCarePage";
import PsychologicalTherapyPage from "@/pages/services/PsychologicalTherapyPage";
import DiverseMedicalServicesPage from "@/pages/services/DiverseMedicalServicesPage";

// Admin Pages
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";

function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Helmet>
          <title>
            MasrCure - خدمات طبية منزلية وأجهزة طبية في مصر | فريق مصر كيور الطبي المتنقل
          </title>
          <meta
            name="description"
            content="MasrCure يقدم خدمات طبية منزلية، تشمل العلاج الطبيعي، التمريض، الاختبارات، ورعاية كبار السن في مصر. فريق MasrCure الطبي المتنقل جاهز لخدمتك في أي وقت."
          />
        </Helmet>
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900">
          <Header />
          <main className="flex-grow pt-24">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                {/* صفحات الموقع */}
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/appointments" element={<AppointmentsPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* صفحات الخدمات */}
                <Route path="/services/home-physical-therapy" element={<HomePhysicalTherapyPage />} />
                <Route path="/services/24-hour-nursing" element={<NursingCarePage />} />
                <Route path="/services/home-tests" element={<HomeTestsPage />} />
                <Route path="/services/elderly-care" element={<ElderlyCarePage />} />
                <Route path="/services/psychological-therapy" element={<PsychologicalTherapyPage />} />
                <Route path="/services/diverse-medical-services" element={<DiverseMedicalServicesPage />} />

                {/* صفحات الأدمن */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Routes>
            </AnimatePresence>
          </main>

          {/* Floating Components */}
          <FloatingWhatsApp />
          <FloatingChat /> {/* الشات الحي يظهر على كل الصفحات */}
          <ScrollToTop />
          <Footer />
          <Toaster />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
