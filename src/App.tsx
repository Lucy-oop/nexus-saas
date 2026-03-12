import { useEffect, useState } from 'react';
import { AnimatePresence,motion } from 'framer-motion';

import './App.css';
import BackgroundEffects from './components/layout/Background';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

import HomePage from './pages/HomePage';
import DashboardPage from './pages/Dashboard';
import AuthPage from './pages/AuthPage';

import FeaturesSection from './components/sections/FeaturesSection';
import PricingSection from './components/sections/PricingSection';

export default function App(){
  const [currentPage, setCurrentPage] = useState("home");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(()=> {
    if (theme === "dark"){
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  },[theme]);

  const toggleTheme = () => setTheme((prev) =>( prev === "dark" ? "light" : "dark"));

  const handleNav = (id:string) => {
    setCurrentPage(id);
    window.scrollTo(0,0);
  };

  const isAuthPage = currentPage === "login" || currentPage === "signup"; 



  return (
    <div className={`flex flex-col min-h-screen w-full font-sans transition-colors duration-300 selection:bg-indigo-500/30 ${theme === "dark" ? "dark bg-[#0a0a0a] text-slate-50" : "bg-slate-50 text-slate-900"}`}>
      <BackgroundEffects />

      {!isAuthPage && 
      (<Header 
      currentPage={currentPage}
      theme={theme} 
      toggleTheme={toggleTheme}
      handleNav={handleNav} />)}

      {/* Main Content Area */}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <HomePage key="home" setPage={setCurrentPage} />
          )}
          {currentPage === "features" && (
            <motion.div key="features" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="pt-20" >
              <FeaturesSection />
            </motion.div>
          )}
          {currentPage === "pricing" && (
            <motion.div key="pricing" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="pt-20" >
              <PricingSection />
            </motion.div>
          )}
          {currentPage === "dashboard" && (
            <DashboardPage key="dashboard"/>
          )}
          {currentPage === "login" && (
            <AuthPage key="login" type="login" setPage={setCurrentPage} />
          )}
          {currentPage === "signup" && (
            <AuthPage key="signup" type="signup" setPage={setCurrentPage} />
          )}

        </AnimatePresence>

      </main>
     {/* Footer */}
     {!isAuthPage && currentPage !== "dashboard" && (
      <Footer />
     )}
    </div>
  );
}
