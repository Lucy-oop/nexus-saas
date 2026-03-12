import { motion } from "framer-motion";
import { Code2, Database , Layers , Shield ,Sparkles , Zap } from "lucide-react";
import Card from "../ui/Card";

export default function FeaturesSection(){
    const features = [
        { icon : <Zap className="h-6 w-6 text-amber-500" />,
          title : "Real-time Processing"  ,
          desc : "Process millions of events per second with sub-millisecond latency."
        },
       { icon : <Shield className="h-6 w-6 text-emerald-500" />,
          title : "Bank-grade Security"  ,
          desc : "SOC2 Type II certified. Your data is encrypted at rest and in transit."
        }, 
       { icon : <Database className="h-6 w-6 text-blue-500" />,
          title : "Global Edge Network"  ,
          desc : "Deploy your logic globally with 200+ edge locations."
        },
        { icon : <Code2 className="h-6 w-6 text-indigo-500" />,
          title : "Developer First"  ,
          desc : "Intuitive APIs, robust SDKs, and comprehensive documentation."
        },
        { icon : <Sparkles className="h-6 w-6 text-purple-500" />,
          title : "AI-Powered Insights"  ,
          desc : "Automated anomaly detection and predictive scaling."
        },
        { icon : <Layers className="h-6 w-6 text-pink-500" />,
          title : "Seamless Integrations"  ,
          desc : "Connects with your existing stack in minutes, not months."
        },
    ];
    return (
        <div className="py-24 relative">
            <div className="container px-4 md:px-6 mx-auto max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">Everything you need to scale</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg">We've built the hardest parts of infrastructure so you can focus on building your product.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((f,i)=> (
                        <motion.div 
                         key={i}
                         initial={{ opacity:0 , y: 20 }}
                         whileInView={{ opacity:1 , y: 0}}
                         transition={{ duration: 0.5, delay: i * 0.1}}
                         viewport={{ once: true }} >
                            <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                                <div className="h-12 w-12 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {f.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2 ">{f.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400">{f.desc}</p>

                            </Card>
                        </motion.div>
                    ))}

                </div>
            </div>
        </div>

    );

}