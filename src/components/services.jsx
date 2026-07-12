import React from "react";
import { useTranslation } from "react-i18next";
import { Reveal, Stagger, StaggerItem } from "./ui/motion";

const Services = () => {
    const { t } = useTranslation();

    const services = [
        {
            icon: 'psychology',
            title: t('services.aiTitle'),
            desc: t('services.aiDesc'),
            features: [
                t('services.aiFeatures.docAnalysis'),
                t('services.aiFeatures.crmIntegration'),
                t('services.aiFeatures.businessAutomation'),
                t('services.aiFeatures.crmErp')
            ],
            iconBg: 'bg-blue-100', iconText: 'text-blue-600', check: 'text-blue-600', tint: 'from-blue-50/70'
        },
        {
            icon: 'rocket_launch',
            title: t('services.telegramTitle'),
            desc: t('services.telegramDesc'),
            features: [
                t('services.telegramFeatures.miniApps'),
                t('services.telegramFeatures.bots'),
                t('services.telegramFeatures.payments'),
                t('services.telegramFeatures.accounts')
            ],
            iconBg: 'bg-violet-100', iconText: 'text-violet-600', check: 'text-violet-600', tint: 'from-violet-50/70'
        },
        {
            icon: 'devices',
            title: t('services.webTitle'),
            desc: t('services.webDesc'),
            features: [
                t('services.webFeatures.landing'),
                t('services.webFeatures.multiPage'),
                t('services.webFeatures.dashboards'),
                t('services.webFeatures.saas')
            ],
            iconBg: 'bg-pink-100', iconText: 'text-pink-600', check: 'text-pink-600', tint: 'from-pink-50/70'
        },
        {
            icon: 'smartphone',
            title: t('services.mobileTitle'),
            desc: t('services.mobileDesc'),
            features: [
                t('services.mobileFeatures.ios'),
                t('services.mobileFeatures.android'),
                t('services.mobileFeatures.games'),
                t('services.mobileFeatures.crossPlatform')
            ],
            iconBg: 'bg-emerald-100', iconText: 'text-emerald-600', check: 'text-emerald-600', tint: 'from-emerald-50/70'
        }
    ];

    return (
        <section id="solutions" className="py-12 md:py-16 max-w-7xl mx-auto px-6" name="сервисы">
            <Reveal className="mb-10 text-center max-w-2xl mx-auto">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-primary text-xs font-bold uppercase tracking-widest mb-5">{t('services.badge')}</span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">{t('services.heading')}</h2>
            </Reveal>

            <Stagger className="grid md:grid-cols-2 gap-6">
                {services.map((s, i) => (
                    <StaggerItem key={i} className="h-full">
                        <div className={`bento-ring group h-full flex flex-col rounded-[28px] soft-card p-8 bg-gradient-to-br ${s.tint} to-white`}>
                            <div className="flex items-start gap-5 mb-5">
                                <div className={`size-14 flex-shrink-0 ${s.iconBg} ${s.iconText} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-ink mb-2">{s.title}</h3>
                                    <p className="text-body leading-relaxed text-[15px]">{s.desc}</p>
                                </div>
                            </div>
                            <ul className="mt-auto pt-5 border-t border-slate-100 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                                {s.features.map((f, idx) => (
                                    <li key={idx} className="flex items-center gap-2.5">
                                        <span className={`material-symbols-outlined text-lg ${s.check}`}>check_circle</span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </StaggerItem>
                ))}
            </Stagger>
        </section>
    );
};

export default Services;
