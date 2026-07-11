import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const Services = () => {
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
            iconBg: 'bg-primary/10',
            iconText: 'text-primary',
            checkColor: 'text-primary'
        },
        {
            icon: 'rocket_launch',
            title: t('services.telegramTitle'),
            desc: t('services.telegramDesc'),
            features: [
                t('services.telegramFeatures.miniApps'),
                t('services.telegramFeatures.bots'),
                t('services.telegramFeatures.payments'),
                t('services.telegramFeatures.accounts'),
                t('services.telegramFeatures.integration')
            ],
            iconBg: 'bg-secondary/10',
            iconText: 'text-secondary',
            checkColor: 'text-secondary'
        },
        {
            icon: 'devices',
            title: t('services.webTitle'),
            desc: t('services.webDesc'),
            features: [
                t('services.webFeatures.landing'),
                t('services.webFeatures.businessCard'),
                t('services.webFeatures.multiPage'),
                t('services.webFeatures.dashboards'),
                t('services.webFeatures.saas')
            ],
            iconBg: 'bg-white/5',
            iconText: 'text-white',
            checkColor: 'text-white'
        },
        {
            icon: 'smartphone',
            title: t('services.mobileTitle'),
            desc: t('services.mobileDesc'),
            features: [
                t('services.mobileFeatures.ios'),
                t('services.mobileFeatures.android'),
                t('services.mobileFeatures.games'),
                t('services.mobileFeatures.crossPlatform'),
                t('services.mobileFeatures.publishing')
            ],
            iconBg: 'bg-purple-500/10',
            iconText: 'text-purple-500',
            checkColor: 'text-purple-500'
        }
    ];

    return (
        <section id="solutions" className="py-32 max-w-7xl mx-auto px-6 bg-gradient-to-b from-darkBg via-slate-900/30 to-darkBg reveal" ref={revealRef} name="сервисы">
            <div className="grid lg:grid-cols-2 gap-8">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="group relative overflow-hidden p-10 bg-gradient-to-br from-darkCard via-slate-900/50 to-darkCard rounded-[48px] border border-white/10 card-glow transition-all hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/20"
                    >
                        <div className={`size-16 ${service.iconBg === 'bg-slate-100 dark:bg-white/5' ? 'bg-white/5' : service.iconBg} ${service.iconText === 'text-slate-900 dark:text-white' ? 'text-white' : service.iconText} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                            <span className="material-symbols-outlined text-4xl font-bold">{service.icon}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            {service.desc}
                        </p>
                        <ul className="space-y-3 text-sm font-semibold opacity-70 text-gray-300">
                            {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                    <span className={`material-symbols-outlined text-xs ${service.checkColor === 'text-slate-900 dark:text-white' ? 'text-white' : service.checkColor}`}>done</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
