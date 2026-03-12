import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";

export default function PricingSection(){
    const [isAnnual ,setIsAnnual ] = useState(true);

    return (
        <div className="py-24 relative ">
            <div className="container px-4 md:px-6 mx-auto max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">Simple, transparent pricing</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">No hidden fees. No surprise charges.</p>

                    <div className="flex items-center justify-center space-x-3">
                        <span className={`text-sm ${!isAnnual ? "font-bold" : "text-slate-500"}`}>Monthy</span>
                        <button 
                         onClick={()=> setIsAnnual(!isAnnual)}
                         className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${ isAnnual ? "translate-x-6" : "translate-x-1"}`} />
                        </button>
                        <span className={`text-sm flex items-center ${!isAnnual ? "font-bold" : "text-slate-500"}`}>
                            Annually <span className="ml-1.5 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-500/20 dark:text-green-400">Save 20%</span>
                        </span>

                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Starter */}
                    <Card className="p-8 flex flex-col">
                     <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Starter</h3>
                     <p className="text-slate-500 text-sm mb-6">Perfect for side projects and startups.</p>

                     <div className="mb-6">
                        <span className="text-4xl font-extrabold">${isAnnual ? "19" : "24"}</span>
                        <span className="text-slate-500">/mo</span>
                     </div>
                     <ul className="space-y-4 mb-8 flex-1">
                        {["Up to 10,000 requests/mo", "Basic analytics", "Community support", "1 team member"].map((f,i) => (
                            <li key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="h-4 w-4 text-indigo-500 mr-3 flex-shrink-0" />{f}</li>
                        ))}
                     </ul>
                     <Button variant="secondary" className="w-full">Get Started</Button>
                    </Card>

                    {/* Pro */}
                    <Card className="p-8 flex flex-col relative border-indigo-500/50 shadow-indigo-500/10 scale-105 z-10">
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4">
                        <span className="inline-flex items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white shadow-sm">Popular</span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Professional</h3>
                     <p className="text-slate-500 text-sm mb-6">For scaling applications.</p>

                     <div className="mb-6">
                        <span className="text-4xl font-extrabold">${isAnnual ? "49" : "59"}</span>
                        <span className="text-slate-500">/mo</span>
                     </div>
                     <ul className="space-y-4 mb-8 flex-1">
                        {["Up to 100,000 requests/mo", "Advanced analytics", "Priority email support", "Up to 5 team members", "Custom domains"].map((f,i) => (
                            <li key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="h-4 w-4 text-indigo-500 mr-3 flex-shrink-0" />{f}</li>
                        ))}
                     </ul>
                     <Button className="w-full">Start Free Trial</Button>
                    </Card>

                    {/* Enterprise */}

                    <Card className="p-8 flex flex-col">
                     <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Enterprise</h3>
                     <p className="text-slate-500 text-sm mb-6">For large scale organizations.</p>

                     <div className="mb-6">
                    <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
                     Custom
                    </span>
                     </div>

                     <ul className="space-y-4 mb-8 flex-1">
                        {["Unlimited requests", "Custom SLA", "24/7 phone support", "Unlimited team members", "Dedicated account manager"].map((f,i) => (
                            <li key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="h-4 w-4 text-indigo-500 mr-3 flex-shrink-0" />{f}</li>
                        ))}
                     </ul>
                     <Button variant="secondary" className="w-full">Contact Sales</Button>
                    </Card>



                </div>



            </div>
        </div>

    )
}