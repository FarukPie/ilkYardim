"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Activity, Search, ThermometerSnowflake, Bandage, PersonStanding } from "lucide-react";

export default function DusmeCarpmaPage() {
    const steps = [
        {
            title: "Önce Sakinleş",
            description: "Düştüğünde ya da arkadaşın düştüğünde ağlamak veya korkmak çok normal. Derin bir nefes al ve nerenin acıdığını bulmaya çalış.",
            Icon: Search,
            color: "text-primary bg-primary/10",
            borderColor: "border-primary/20",
        },
        {
            title: "Şişlik Varsa Buz Koy",
            description: "Morarma ya da şişlik varsa hemen temiz bir beze sarılı buz ya da soğuk su torbası koy. Bu, şişliğin inmesine yardımcı olur.",
            Icon: ThermometerSnowflake,
            color: "text-tertiary bg-tertiary/10",
            borderColor: "border-tertiary/20",
        },
        {
            title: "Kanama Varsa Bastır",
            description: "Eğer küçük bir sıyrık kanıyorsa, temiz bir mendille veya havluyla üzerine 5-10 dakika hafifçe bastır. Sonra yetişkinlerden yardım iste.",
            Icon: Bandage,
            color: "text-secondary bg-secondary/10",
            borderColor: "border-secondary/20",
        },
        {
            title: "Kalkamıyorsa Kıpırdatma!",
            description: "ÖĞRENMEN GEREKEN EN ÖNEMLİ ŞEY: Arkadaşın yüksek bir yerden düştüyse ve acıdan kalkamıyorsa, ONU ASLA HAREKET ETTİRME. Hemen 112'yi arat.",
            Icon: PersonStanding,
            color: "text-quaternary bg-quaternary/10",
            borderColor: "border-quaternary/20",
        },
    ];

    return (
        <main className="min-h-screen p-6 md:p-12 lg:p-20 flex flex-col items-center max-w-4xl mx-auto">
            <div className="w-full mb-8">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-tertiary hover:-translate-x-1 transition-all font-bold text-lg bg-white/50 px-4 py-2 rounded-full shadow-sm hover:shadow">
                    <ArrowLeft className="w-5 h-5" /> Ana Sayfaya Dön
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center w-full mb-12"
            >
                <div className="inline-flex items-center justify-center p-6 bg-tertiary/20 rounded-full mb-8 shadow-sm animate-bounce cursor-default">
                    <Activity className="w-16 h-16 text-tertiary" strokeWidth={2.5} />
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight mb-6">
                    Düşme ve Çarpma
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 font-semibold leading-relaxed max-w-3xl mx-auto bg-white/40 p-6 rounded-3xl border-2 border-slate-100 shadow-sm">
                    Oyun oynarken hepimiz düşebiliriz! Önemli olan düştükten sonra yaraya nasıl bakacağımızı bilmek.
                </p>
            </motion.div>

            <div className="flex flex-col gap-6 w-full relative">
                {/* Timeline Line */}
                <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-1 bg-slate-100 rounded-full -translate-x-1/2 hidden md:block"></div>

                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                    >
                        {/* Empty space for alternating layout on desktop */}
                        <div className="hidden md:block md:w-1/2"></div>

                        {/* Number indicator for desktop */}
                        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-slate-100 items-center justify-center font-black text-xl text-slate-400 z-10 shadow-sm">
                            {index + 1}
                        </div>

                        {/* Content Card */}
                        <div className={`w-full md:w-1/2 bg-white p-8 rounded-[2rem] shadow-sm border-b-4 ${step.borderColor} hover:shadow-md transition-shadow`}>
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`p-4 rounded-2xl ${step.color} shadow-sm`}>
                                    <step.Icon className="w-8 h-8" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800">{step.title}</h3>
                            </div>
                            <p className="text-lg text-slate-600 font-medium leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </main>
    );
}
