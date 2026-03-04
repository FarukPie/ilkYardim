"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Droplet, Smile, ChevronDown, Snowflake } from "lucide-react";

export default function BurunKanamasiPage() {
    const steps = [
        {
            title: "Sakin Ol ve Oturt",
            description: "Öncelikle sakin ol. Arkadaşını veya kendini bir sandalyeye oturt. Heyecanlanmak kanamayı artırabilir.",
            Icon: Smile,
            color: "text-tertiary bg-tertiary/10",
            borderColor: "border-tertiary/20",
        },
        {
            title: "Başını ÖNE Eğ!",
            description: "En ÖNEMLİ kural: Başını ASLA ARKAYA DEĞİL, hafifçe ÖNE eğ. Böylece kan boğazına akıp mideni bulandırmaz.",
            Icon: ChevronDown,
            color: "text-quaternary bg-quaternary/10",
            borderColor: "border-quaternary/20",
        },
        {
            title: "Burnunu Tut (5 Dakika)",
            description: "Burnunun yumuşak kısmını (kanatlarını) iki parmağınla mandal gibi hiç bırakmadan 5 dakika boyunca sıkıca tut.",
            Icon: Droplet,
            color: "text-primary bg-primary/10",
            borderColor: "border-primary/20",
        },
        {
            title: "Soğuk Uygula",
            description: "Kanama azalmıyorsa burnunun üstüne veya ensene soğuk bir bez ya da buza sarılı havlu koyabilirsin.",
            Icon: Snowflake,
            color: "text-secondary bg-secondary/10",
            borderColor: "border-secondary/20",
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
        hidden: { opacity: 0, scale: 0.95, y: 15 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
    };

    return (
        <main className="min-h-screen p-6 md:p-12 lg:p-20 flex flex-col items-center max-w-4xl mx-auto">
            <div className="w-full mb-8">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-secondary hover:-translate-x-1 transition-all font-bold text-lg bg-white/50 px-4 py-2 rounded-full shadow-sm hover:shadow">
                    <ArrowLeft className="w-5 h-5" /> Ana Sayfaya Dön
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className="text-center w-full"
            >
                <div className="inline-flex items-center justify-center p-6 bg-secondary/20 rounded-[2rem] mb-8 shadow-sm hover:rotate-6 transition-transform cursor-default">
                    <Droplet className="w-16 h-16 text-secondary" strokeWidth={2.5} />
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight mb-6">
                    Burun Kanaması
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 font-semibold leading-relaxed max-w-2xl mx-auto bg-white/40 p-6 rounded-3xl border-2 border-slate-100 mb-12 shadow-sm">
                    Kan görmek biraz korkutucu olabilir ama doğru adımlarla saniyeler içinde kanamayı durdurabilirsin!
                </p>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
            >
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className={`flex flex-col items-center text-center gap-4 bg-white p-8 rounded-[2.5rem] shadow-sm border-2 ${step.borderColor} hover:shadow-md hover:-translate-y-1 transition-all relative overflow-hidden`}
                    >
                        <div className={`p-5 rounded-full ${step.color} shadow-sm`}>
                            <step.Icon className="w-10 h-10" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800">
                            <span className="text-slate-400 block text-sm mb-1 uppercase tracking-wider font-extrabold">Adım {index + 1}</span>
                            {step.title}
                        </h3>
                        <p className="text-lg text-slate-600 font-medium leading-relaxed">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </main>
    );
}
