import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();

  // Detect RTL / Arabic
  const isArabic = document.documentElement.dir === "rtl";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: "/", label: { en: "Home", ar: "الرئيسية" } },
    { path: "/about", label: { en: "About", ar: "عن الفريق" } },
    { path: "/services", label: { en: "Services", ar: "الخدمات" } },
    { path: "/testimonials", label: { en: "Testimonials", ar: "آراء العملاء" } },
    { path: "/contact", label: { en: "Contact", ar: "اتصل بينا" } },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
      ${isArabic ? "pr-3" : "pl-3"} 
      ${
        isScrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md"
          : "bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm"
      }`}
    >
      <nav className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Logo + Name */}
          <Link
            to="/"
            className={`flex items-center space-x-2 rtl:space-x-reverse group`}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 md:w-24 md:h-24 overflow-hidden rounded-xl"
            >
              <motion.img
                src={Logo}
                alt="MasrCure Logo"
                className="w-full h-full object-contain"
                animate={{ scale: 1.6 }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>

            <span
              className={`text-xl md:text-2xl font-bold transition-colors duration-300 
              ${
                isScrolled || isMobileMenuOpen
                  ? "text-teal-700 dark:text-teal-400"
                  : "text-gray-800 dark:text-slate-200"
              }`}
            >
              {t({ en: "MasrCure", ar: "مصر كيور" })}
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-2 bg-white/50 dark:bg-slate-800/50 rounded-full shadow-sm p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="relative px-4 py-2 rounded-full font-medium transition-colors duration-300 text-gray-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400"
              >
                {({ isActive }) => (
                  <>
                    {t(item.label)}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500"
                        layoutId="underline"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center space-x-2 rtl:space-x-reverse">
            <ThemeToggle />
            <LanguageToggle />

            <Button
              asChild
              className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <Link to="/appointments">
                {t({ en: "Book Now", ar: "احجز دلوقتي" })}
              </Link>
            </Button>
          </div>

          {/* Mobile Controls */}
          <div
            className={`lg:hidden flex items-center ${
              isArabic ? "space-x-reverse space-x-1" : "space-x-1"
            }`}
          >
            <ThemeToggle />
            <LanguageToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="transition-colors duration-300 text-gray-800 dark:text-slate-200"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={isMobileMenuOpen ? "x" : "menu"}
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -45, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </motion.div>
              </AnimatePresence>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden mt-2 bg-white dark:bg-slate-800 rounded-lg shadow-xl"
            >
              <div
                className={`flex flex-col p-2 space-y-2 ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `block w-full px-4 py-3 rounded-md transition-colors ${
                        isActive
                          ? "bg-teal-50 dark:bg-teal-900/50 text-teal-600 dark:text-teal-300 font-semibold"
                          : "text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700"
                      }`
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                ))}

                <Button
                  asChild
                  size="lg"
                  className="w-full mt-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white"
                >
                  <Link to="/appointments">
                    {t({ en: "Book Now", ar: "احجز دلوقتي" })}
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
