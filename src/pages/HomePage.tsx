import { motion } from "framer-motion";
import HeroSection from "../components/sections/HeroSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import PricingSection from "../components/sections/PricingSection";


type HomePageProps = {
    setPage: (p: string) => void;
};

export default function HomePage({ setPage }: HomePageProps) {
    return (
        <motion.div 
         key="home"
         initial ={{ opacity:0}}
         animate ={{ opacity: 1}}
         exit={{ opacity: 0}}
         >
            <HeroSection setPage={setPage}/>
            <FeaturesSection />
            <PricingSection />

        </motion.div>
    );
}