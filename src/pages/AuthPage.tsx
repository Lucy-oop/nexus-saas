import { motion } from "framer-motion";
import { Command } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

type AuthPageProps = {
    type : "login" | "signup" ;
    setPage: (p: string)=> void;
}

export default function AuthPage({ type ,setPage}: AuthPageProps) {
    return (
        <motion.div 
        initial={{opacity: 0,scale: 0.95}}
        animate={{opacity: 1,scale: 1}}
        exit={{opacity: 0,scale: 0.95}}
        className="min-h-screen flex items-center justify-center p-4 relative"
        >
            <div className="absolute inset-0 bg-slate-50 dark:bg-black -z-10" />
                <Card className="w-full max-w-md p-8 shadow-2xl">
                    <div className="flex flex-col items-center mb-8">

                        <div className="h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/30">
                            <Command className="h-6 w-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold">{type === "login" ? "Welcome back" : "Create an account"}</h2>
                            <p className="text-slate-500 text-sm mt-2 text-center">
                                {type === "login" ? "Enter your details to access your dashboard" : "Start your 14-day free trial. No credit card required."}  
                            </p>
                    </div>

                    <form className="space-y-4"
                         onSubmit={(e)=>{
                            e.preventDefault();
                            setPage("dashboard");
                         }}>
                            {type === "signup" && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Full Name</label>
                                    <Input type="text" placeholder="Lucy L" required />

                                </div>
                            )}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email address</label>
                                <Input type="email" placeholder="tomon65@example.com" required />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                   <label className="text-sm font-medium">Password</label>
                                   {type === "login" && <a href="#" className="text-xs text-indigo-600 hover:underline">Forgot password?</a> }
                                </div>
                                <Input type="password" placeholder="••••••••" required />
                            
                            </div>
                            <Button type="submit" className="w-full mt-6">
                                { type === "login" ? "Sign In" : "Create Account"}
                            </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-slate-500">
                        {type === "login" ? "Don't have an account? " : "Already have an account? "}
                        <button 
                         type="button"
                         onClick={()=> setPage(type === "login" ? "signup" : "login")}
                         className="text-indigo-600 font-medium hover:underline">
                            {type === "login" ? "Sign up" : "Log in"}
                        </button>
                    </div>
                </Card>
        </motion.div>

        
    );
}