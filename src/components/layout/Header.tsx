import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Menu , Moon, Sun, X } from "lucide-react";
import Button from "../ui/Button";

type HeaderProps = {
    currentPage : string;
    theme: "light" | "dark";
    toggleTheme: () => void;
    handleNav: (id:string)=> void;
};


export default function Header({
    currentPage,
    theme,
    toggleTheme,
    handleNav
}: HeaderProps) {
 const [mobileMenuOpen , setMobileMenuOpen ] = useState(false);

    const navLinks = [
        { name: "Features", id: "features" },
        { name: "Pricing", id: "pricing" },
        { name: "Dashboard Demo", id: "dashboard" },
    ]
    const onNavClick = (id:string) => {
        handleNav(id);
        setMobileMenuOpen(false);
    }
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-black/50 ">
            <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4 md:px-6">
                {/* logo */}
                <div className="flex items-center gap-2 cursor-pointer" onClick={()=>onNavClick("home") }>
                     <div className="bg-indigo-600 p-1.5 rounded-lg">
                        <Command className="h-5 w-5 text-white"/>
                     </div>
                     <span className="font-bold text-xl tracking-tight">Nexus</span>
                </div>
                {/* middle Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link)=> (
                        <button 
                        key={link.id}
                        onClick={()=>onNavClick(link.id)}
                        className={`text-sm font-medium transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${currentPage === link.id ? "text-indigo-600 dark:text-indigo-400" : "text-slate-600 dark:text-slate-300"}`}>
                            {link.name}
                            </button>
                    ))}
                </nav>
                {/* Right (mood,login,menu) */}

                <div className="flex items-center gap-4" >
                    <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                        {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5"/>}
                    </button>

                    <div className="hidden md:flex gap-2">
                        <Button variant="ghost" onClick={()=> onNavClick("login")}>Log in</Button>
                        <Button onClick={()=> onNavClick("signup")}>Sign up</Button>
                    </div>
                    <button className="md:hidden p-2" onClick={()=>setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                    </button>
                </div>
            </div>
            {/* Mobile Nav Dropdown */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                    initial = {{ height :0 , opacity :0}}
                    animate = {{ height : "auto" , opacity:1}}
                    exit    = {{ height : 0 , opacity:0}}
                    className="md:hidden border-b border-slate-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden">

                    <div className="flex flex-col px-4 py-4 space-y-4">
                        {navLinks.map ((link) => (
                            <button key={link.id} onClick={()=> onNavClick(link.id)} className="text-left text-base font-medium p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg">
                                {link.name}
                            </button>
                        ))}
                        <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-200 dark:border-white/10">
                        <Button variant="secondary" onClick={()=> onNavClick("login")}>Log in</Button>
                        <Button onClick={()=> onNavClick("signup")}>Sign up</Button>
                        
                        </div>

                    </div>

                    </motion.div>
                )}

               
            </AnimatePresence>



        </header>

    )
};