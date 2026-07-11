import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const Stats = () => {
    const { t } = useTranslation();
    const revealRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (revealRef.current) {
            observer.observe(revealRef.current);
        }

        return () => {
            if (revealRef.current) {
                observer.unobserve(revealRef.current);
            }
        };
    }, []);

    return (
        <section id="stats" className="py-24 bg-gradient-to-b from-darkBg via-slate-900/50 to-darkBg reveal" ref={revealRef}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold mb-4 tracking-tight text-white">{t('stats.title')}</h2>
                    <p className="opacity-80 max-w-2xl mx-auto italic text-gray-300">
                        "{t('stats.quote')}"
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    <div className="p-8 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-indigo-500/10 rounded-2xl border border-blue-500/20 card-glow hover:border-blue-500/40 transition-all">
                        <div className="text-5xl font-black mb-2 tracking-tighter bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">50+</div>
                        <p className="text-sm opacity-80 font-semibold uppercase text-gray-200">{t('stats.projects')}</p>
                    </div>
                    <div className="p-8 bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-indigo-500/10 rounded-2xl border border-purple-500/20 card-glow hover:border-purple-500/40 transition-all">
                        <div className="text-5xl font-black mb-2 tracking-tighter bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">70%</div>
                        <p className="text-sm opacity-80 font-semibold uppercase text-gray-200">{t('stats.timeSavings')}</p>
                    </div>
                    <div className="p-8 bg-gradient-to-br from-indigo-500/10 via-blue-500/5 to-cyan-500/10 rounded-2xl border border-indigo-500/20 card-glow hover:border-indigo-500/40 transition-all">
                        <div className="text-5xl font-black mb-2 tracking-tighter bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">24/7</div>
                        <p className="text-sm opacity-80 font-semibold uppercase text-gray-200">{t('stats.support')}</p>
                    </div>
                    <div className="p-8 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10 rounded-2xl border border-emerald-500/20 card-glow hover:border-emerald-500/40 transition-all">
                        <div className="text-5xl font-black mb-2 tracking-tighter bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">0</div>
                        <p className="text-sm opacity-80 font-semibold uppercase text-gray-200">{t('stats.hallucinations')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
