"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import * as LucideIcons from "lucide-react";

interface SubjectCardProps {
    title: string;
    description: string;
    href: string;
    color: string;
    iconName: string;
    delay?: number;
}

export default function SubjectCard({ title, description, href, color, iconName, delay = 0 }: SubjectCardProps) {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.CircleHelp;

    return (
        <Link href={href} className="block h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay, type: "spring", bounce: 0.4 }}
                whileHover={{ scale: 1.03, rotate: (Math.random() > 0.5 ? 1 : -1) * 2 }}
                whileTap={{ scale: 0.95 }}
                className={`relative overflow-hidden rounded-[2rem] p-8 shadow-sm border-2 transition-colors duration-300 hover:shadow-md cursor-pointer flex flex-col items-center text-center h-full gap-5 ${color}`}
            >
                <div className="bg-white/60 p-5 rounded-3xl shadow-sm">
                    <Icon className="w-12 h-12 text-slate-700" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-black text-slate-800">{title}</h3>
                <p className="text-slate-600 font-semibold text-lg leading-relaxed">{description}</p>
            </motion.div>
        </Link>
    );
}
