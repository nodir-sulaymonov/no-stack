import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Reveal } from "./ui/motion";

const Process = () => {
    const { t } = useTranslation();

    const steps = [
        { number: '01', icon: 'search', title: t('process.step1Title'), desc: t('process.step1Desc') },
        { number: '02', icon: 'architecture', title: t('process.step2Title'), desc: t('process.step2Desc') },
        { number: '03', icon: 'code', title: t('process.step3Title'), desc: t('process.step3Desc') },
        { number: '04', icon: 'rocket_launch', title: t('process.step4Title'), desc: t('process.step4Desc') }
    ];

    const Card = ({ step, fromLeft }) => (
        <motion.div
            initial={{ opacity: 0, x: fromLeft ? -50 : 50, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="soft-card rounded-3xl p-6 md:p-7 h-full"
        >
            <div className="flex items-center gap-4 mb-3">
                <div className="size-12 shrink-0 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center shadow-lg shadow-primary/25">
                    <span className="material-symbols-outlined">{step.icon}</span>
                </div>
                <div className="flex items-center gap-2.5">
                    <span className="text-sm font-extrabold text-primary tracking-widest">{step.number}</span>
                    <h4 className="text-lg md:text-xl font-bold text-ink leading-tight">{step.title}</h4>
                </div>
            </div>
            <p className="text-sm text-body leading-relaxed">{step.desc}</p>
        </motion.div>
    );

    return (
        <section id="process" className="py-12 md:py-16 max-w-6xl mx-auto px-6">
            <Reveal className="mb-14 md:mb-16 text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-primary text-xs font-bold uppercase tracking-widest mb-5">{t('process.badge')}</span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">{t('process.title')}</h2>
            </Reveal>

            {/* Десктоп — 2×2 по углам + цепь */}
            <div className="hidden md:block relative">
                {/* Цепь (зигзаг 01 → 02 → 03 → 04) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
                    <defs>
                        <linearGradient id="chainGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stopColor="#2563eb" />
                            <stop offset="1" stopColor="#7c3aed" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M44,25 L56,25 L44,75 L56,75"
                        stroke="url(#chainGrad)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                        className="chain-flow"
                    />
                </svg>

                {/* Узлы-звенья на изгибах цепи */}
                {[
                    { top: '25%', left: '44%' }, { top: '25%', left: '56%' },
                    { top: '75%', left: '44%' }, { top: '75%', left: '56%' }
                ].map((pos, i) => (
                    <div
                        key={i}
                        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-slate-50"
                        style={{ top: pos.top, left: pos.left }}
                    ></div>
                ))}

                <div className="relative z-10 grid grid-cols-2 gap-x-28 gap-y-16 auto-rows-fr">
                    <Card step={steps[0]} fromLeft />
                    <Card step={steps[1]} />
                    <Card step={steps[2]} fromLeft />
                    <Card step={steps[3]} />
                </div>
            </div>

            {/* Мобайл — вертикальная лента */}
            <div className="md:hidden relative pl-10">
                <div className="absolute top-2 bottom-2 left-4 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20 rounded-full"></div>
                <div className="space-y-5">
                    {steps.map((step, i) => (
                        <div key={i} className="relative">
                            <div className="absolute -left-[38px] top-6 size-3 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-slate-50"></div>
                            <Card step={step} fromLeft />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
