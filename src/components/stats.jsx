import React from "react";
import { useTranslation } from "react-i18next";
import { Reveal, Stagger, StaggerItem, Counter } from "./ui/motion";

const Stats = () => {
    const { t } = useTranslation();

    const stats = [
        { node: <Counter to={50} suffix="+" />, label: t('stats.projects'), grad: 'from-blue-500 to-cyan-500' },
        { node: <Counter to={70} suffix="%" />, label: t('stats.timeSavings'), grad: 'from-violet-500 to-fuchsia-500' },
        { node: '24/7', label: t('stats.support'), grad: 'from-indigo-500 to-blue-500' },
        { node: <Counter to={0} />, label: t('stats.hallucinations'), grad: 'from-emerald-500 to-teal-500' }
    ];

    return (
        <section id="stats" className="py-10 md:py-12">
            <div className="max-w-7xl mx-auto px-6">
                <Reveal className="mb-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight text-ink">{t('stats.title')}</h2>
                    <p className="max-w-2xl mx-auto text-body">{t('stats.quote')}</p>
                </Reveal>

                <Stagger className="relative rounded-[32px] soft-card grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden">
                    {stats.map((s, i) => (
                        <StaggerItem key={i} className="p-8 md:p-10 text-center">
                            <div className={`text-5xl md:text-6xl font-extrabold mb-2 tracking-tight bg-gradient-to-r ${s.grad} bg-clip-text text-transparent`}>
                                {s.node}
                            </div>
                            <p className="text-sm font-bold uppercase tracking-wide text-slate-500">{s.label}</p>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
};

export default Stats;
