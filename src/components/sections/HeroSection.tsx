import { motion } from "framer-motion";
import { ArrowRight, Lock , Sparkles } from "lucide-react";
import Button from "../ui/Button";


type HeroSectionProps = {
    setPage : (p: string) => void;
};

export default function HeroSection({ setPage }:HeroSectionProps) {
     return (
        <div className="relative pt-32 pb-20 lg:pt-48 lg:pd-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
            <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-7xl">
                <div className="flex flex-col items-center text-center space-y-8">
                    <motion.div
                    initial={{opacity:0 ,y:20}}
                    animate={{opacity:1 ,y:0}}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10  px-3 py-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 backdrop-blur-md">
                        <Sparkles className="mr-2 h-4 w-4"/>Introducing Nexus
                    </motion.div>

                    <motion.h1 
                    initial={{opacity:0,y:20}}
                    animate={{opacity:1,y:0}}
                    transition={{ duration:0.5,delay:0.1 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">
                        the Intelligence Layer 
                        <br className="hidden sm:inline"/> 
                        for Modern Teams
                    </motion.h1>

                    <motion.p 
                    initial={{opacity:0 , y:20 }}
                    animate={{opacity:1 ,y:0 }}
                    transition={{ duration:0.5 , delay:0.2}}
                    className="max-w-[42rem] leading-normal text-slate-600 sm:text-xl sm:leading-8 dark:text-slate-400">
                        Empower your workflow with predictive analytics, generative workflows, and real-time insights. Built for scale, designed for humans.
                    </motion.p>

                    <motion.div 
                    initial={{opacity:0 , y:20 }}
                    animate={{opacity:1 , y:0 }}
                    transition={{ duration:0.5 , delay:0.3}}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Button size="lg" onClick={()=> setPage("signup")} className="group text-lg px-8">
                            Start free Trial <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <Button variant="secondary" size="lg" onClick={()=> setPage("dashboard")} className="text-lg px-8 " > 
                            View Dashboard 
                        </Button>
                    </motion.div>
                </div>
         {/* Dashboard Mockup */}
         <motion.div 
         initial={{opacity:0,y:40}}
         animate={{opacity:1,y:0}}
         transition={{ duration:0.8, delay:0.5 , ease:"easeOut" }}
         className="mt-20 relative mx-auto max-w-6xl">
             {/* for mac window background */}
            <div className="absolute inset-0 -top-4 -bottom-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2rem] blur-2xl opacity-20 dark:opacity-30 "></div>
              {/* Mac border - white line shadow */}
                <div className="relative rounded-2xl border border-slate-200/50 bg-white/40 dark:bg-black/40 backdrop-blur-2xl shadow-2xl overflow-hidden ring-1 ring-white/10" > 
                    {/* Mac Window Header */}
                    <div className="flex items-center px-4 py-3 border-b border-slate-200/50 dark:border-white/10 bg-white/50 dark:bg-white/5">

                        <div className="flex space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                            <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                        </div>
                        <div className="mx-auto text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center">
                            <Lock className="w-3 h-3 mr-1"/> app.nexus
                        </div>
                    </div>
                    {/* Mockup Content */}

                    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                         <div className="col-span-1 space-y-4 hidden md:block">
                            <div className="h-8 w-32 bg-slate-200/50 dark:bg-white/10 rounded-lg animate-pulse"></div>
                            <div className="space-y-2">
                                {[1,2,3,4,5].map(i => (
                                    <div key={i} className="h-10 w-full bg-slate-100/50 dark:bg-white/5 rounded-lg flex items-center px-3">
                                        <div className="h-4 w-4 rounded bg-slate-200 dark:bg-white/20 mr-3"></div>
                                        <div className="h-3 w-24  bg-slate-200 dark:bg-white/10 rounded"></div>
                                    </div>
                                ))}
                            </div>
                         </div>
                         <div className="col-span-1 md:col-span-2 space-y-6">
                            <div className="grid grid-cols-2 gap-4">

                                <div className="h-24 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 p-4 flex flex-col justify-between">
                                    <div className="h-3 w-20 bg-indigo-500/30 rounded"></div>
                                    <div className="h-8 w-32 bg-indigo-500/40 rounded"></div>
                                </div>

                                <div className="h-24 rounded-xl bg-slate-100/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 p-4 flex flex-col justify-between">
                                    <div className="h-3 w-20 bg-slate-300 dark:bg-white/20 rounded"></div>
                                    <div className="h-8 w-24 bg-slate-300 dark:bg-white/20 rounded"></div>
                                </div>
                            </div>

                            <div className="h-64 rounded-xl bg-slate-100/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 p-4">
                             <div className="h-full w-full flex items-end justify-between space-x-2 pt-8">
                                {[40,70,45,90,65,100,80].map((h, i) => (
                                    <div key={i} className="w-full bg-indigo-500/40 dark:bg-indigo-500/60 rounded-t-sm transition-all duration-1000" style={{ height: `${h}%` }}></div>
                                ))}
                             </div>
                            </div>

                         </div>
                    </div>


                </div>
           
         </motion.div>

            </div>

        </div>

     );
}