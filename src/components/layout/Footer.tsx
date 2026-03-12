import { Command } from "lucide-react";

export default function Footer(){
    return (
        <footer className="border-t border-slate-200/50 dark:border-white/10 py-12 backdrop-blur-sm">
            <div className="container px-4 md:px-6 mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                    <Command  className="h-5 w-5"/>
                    <span className="font-semibold">Nexus Inc.</span>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Twitter</a>
                    <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Github</a>
                </div>
                <p>©{new Date().getFullYear()} Nenus.All rights reserved.</p>

                
            </div>

        </footer>
    );
}