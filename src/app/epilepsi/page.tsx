"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Brain, Clock, ShieldCheck, Hand } from "lucide-react";

export default function EpilepsiPage() {
    const steps = [
        {
            title: "Sakin Ol!",
            description: "Panik yapmana gerek yok. Nöbet genelde kısa sürer ve arkadaşın bir süre sonra kendine gelecektir.",
            Icon: Brain,
            color: "text-primary bg-primary/10",
            borderColor: "border-primary/20",
        },
        {
            title: "Zaman Tut",
            description: "Nöbetin ne zaman başladığına bak. Eğer 5 dakikadan uzun sürerse hemen bir yetişkine haber ver veya 112'yi arat.",
            Icon: Clock,
            color: "text-secondary bg-secondary/10",
            borderColor: "border-secondary/20",
        },
        {
            title: "Güvende Tut",
            description: "Arkadaşını yavaşça yere yatır. Başının altına yumuşak bir yastık veya ceket koy. Etrafındaki sert eşyaları ondan uzaklaştır.",
            Icon: ShieldCheck,
            color: "text-tertiary bg-tertiary/10",
            borderColor: "border-tertiary/20",
        },
        {
            title: "Asla Zorla Tutma!",
            description: "Onun hareketlerini durdurmaya çalışma ve ağzına KESİNLİKLE bir şey koyma. Nöbet bittiğinde rahat nefes alması için onu yan tarafına yatır.",
            Icon: Hand,
            color: "text-quaternary bg-quaternary/10",
            borderColor: "border-quaternary/20",
        },
    ];

    const containerVariants: any = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants: any = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
    };

    return (
        <main className="min-h-screen p-6 md:p-12 lg:p-20 flex flex-col items-center max-w-4xl mx-auto">
            <div className="w-full mb-8">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-bold text-lg bg-white/50 px-4 py-2 rounded-full shadow-sm hover:shadow">
                    <ArrowLeft className="w-5 h-5" /> Ana Sayfaya Dön
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="text-center mb-16 w-full"
            >
                <div className="inline-flex items-center justify-center p-6 bg-primary/20 rounded-[2rem] mb-8 shadow-sm rotate-3 hover:rotate-0 transition-transform cursor-default">
                    <Brain className="w-16 h-16 text-primary" strokeWidth={2.5} />
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight mb-8">
                    Epilepsi Nöbeti
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 font-semibold leading-relaxed max-w-2xl mx-auto bg-white/40 p-6 rounded-3xl border-2 border-slate-100">
                    Arkadaşının beyninde küçük bir elektrik fırtınası koptuğunda neler yapman gerektiğini adım adım öğrenelim.
                </p>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-6 w-full"
            >
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className={`flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white p-6 md:p-8 rounded-3xl shadow-sm border-2 ${step.borderColor} hover:shadow-md transition-shadow relative overflow-hidden`}
                    >
                        <div className={`p-5 rounded-3xl shrink-0 ${step.color} shadow-sm`}>
                            <step.Icon className="w-10 h-10" strokeWidth={2.5} />
                        </div>
                        <div className="text-center sm:text-left">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">
                                <span className="text-slate-400 mr-2">#{index + 1}</span>
                                {step.title}
                            </h3>
                            <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </main>
    );
}
