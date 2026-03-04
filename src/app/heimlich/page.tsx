"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, HeartPulse, UserCircle2, Info, ArrowUpToLine, CircleHelp } from "lucide-react";

export default function HeimlichPage() {
    const steps = [
        {
            title: "Boğulduğunu Anla",
            description: "Eğer arkadaşın öksüremiyorsa, konuşamıyorsa ve ellerini boğazına götürüyorsa yardıma ihtiyacı vardır.",
            Icon: CircleHelp,
            color: "text-quaternary bg-quaternary/10",
            borderColor: "border-quaternary/20",
        },
        {
            title: "Arkasında Dur",
            description: "Hemen arkadaşının arkasına geç ve kollarını onun beline, tıpkı sarılır gibi dola.",
            Icon: UserCircle2,
            color: "text-secondary bg-secondary/10",
            borderColor: "border-secondary/20",
        },
        {
            title: "Yumruğunu Hazırla",
            description: "Bir elini yumruk yap. Yumruğunun başparmak tarafını arkadaşının göbek deliğinin hemen üstüne yerleştir. Diğer elinle de yumruğunu tut.",
            Icon: Info,
            color: "text-tertiary bg-tertiary/10",
            borderColor: "border-tertiary/20",
        },
        {
            title: "İçeri ve Yukarı!",
            description: "Şimdi 5 kez kuvvetlice İÇERİ ve YUKARI doğru (sanki onu havaya kaldıracakmış gibi) bastır. Boğazındaki şey çıkana kadar tekrarla.",
            Icon: ArrowUpToLine,
            color: "text-primary bg-primary/10",
            borderColor: "border-primary/20",
        },
    ];

    return (
        <main className="min-h-screen p-6 md:p-12 lg:p-20 flex flex-col items-center max-w-4xl mx-auto">
            <div className="w-full mb-8">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary hover:-translate-x-1 transition-all font-bold text-lg bg-white/50 px-4 py-2 rounded-full shadow-sm hover:shadow">
                    <ArrowLeft className="w-5 h-5" /> Ana Sayfaya Dön
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className="text-center w-full mb-12"
            >
                <div className="inline-flex items-center justify-center p-6 bg-quaternary/20 rounded-3xl mb-8 shadow-sm">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], filter: ["hue-rotate(0deg)", "hue-rotate(45deg)", "hue-rotate(0deg)"] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <HeartPulse className="w-16 h-16 text-quaternary" strokeWidth={2.5} />
                    </motion.div>
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight mb-6">
                    Heimlich Manevrası
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 font-semibold leading-relaxed max-w-3xl mx-auto bg-white/40 p-6 rounded-3xl border-2 border-slate-100 shadow-sm">
                    Boğazına bir şey kaçan arkadaşını kurtarmak için sadece dört basit ama DÜNYANIN EN GÜÇLÜ adımını öğren!
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-8">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8, rotate: index % 2 === 0 ? -5 : 5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 100 }}
                        className={`flex flex-col items-center text-center gap-4 bg-white p-8 rounded-[2rem] shadow-sm border-2 ${step.borderColor} relative`}
                    >
                        <div className={`p-5 rounded-full ${step.color} shadow-sm -mt-14 border-4 border-white backdrop-blur-md`}>
                            <step.Icon className="w-12 h-12" strokeWidth={2.5} />
                        </div>

                        <div className={`inline-block px-4 py-1 rounded-full text-sm font-black tracking-widest uppercase ${step.color} border ${step.borderColor} mt-2`}>
                            Adım {index + 1}
                        </div>

                        <h3 className="text-2xl font-bold text-slate-800 mt-2">{step.title}</h3>
                        <p className="text-lg text-slate-600 font-medium leading-relaxed">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Warning Box */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-16 bg-red-50 border-2 border-red-200 p-6 md:p-8 rounded-[2rem] w-full text-center shadow-sm"
            >
                <p className="text-red-600 font-bold text-lg md:text-xl">
                    🚨 ÖNEMLİ: Eğer arkadaşın hala ses çıkarabiliyor veya öksürebiliyorsa ona dokunma ve ÖKSÜRMESİNİ SÖYLE. Sadece nefes alamıyorsa bu hareketi yap!
                </p>
            </motion.div>
        </main>
    );
}
