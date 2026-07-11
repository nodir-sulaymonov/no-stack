import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { mubert, assistant, bot_telegram } from "../assets";

const Portfolio = () => {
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

    const projects = [
        {
            category: t('portfolio.aiAgent'),
            title: t('portfolio.aiProjectTitle'),
            desc: t('portfolio.aiProjectDesc'),
            img: assistant,
            categoryColor: "text-primary"
        },
        {
            category: t('portfolio.telegramTWA'),
            title: t('portfolio.telegramProjectTitle'),
            desc: t('portfolio.telegramProjectDesc'),
            img: bot_telegram,
            categoryColor: "text-secondary"
        },
        {
            category: t('portfolio.enterpriseWeb'),
            title: t('portfolio.webProjectTitle'),
            desc: t('portfolio.webProjectDesc'),
            img: mubert,
            categoryColor: "text-gray-500"
        }
    ];

    return (
        <section id="portfolio" className="py-32 bg-gradient-to-b from-darkBg via-slate-900/30 to-darkBg reveal" ref={revealRef} name="портфолио">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-5xl font-extrabold tracking-tight mb-16 italic text-white">{t('portfolio.title')}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <a
                            href="https://mubert.com/"
                            target="_blank"
                            key={i}
                            className="group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-darkCard via-slate-900/50 to-darkCard border border-white/15 shadow-2xl shadow-black/50 hover:border-primary/30 hover:shadow-primary/30 card-glow transition-all duration-300"
                        >
                            <div className="aspect-video overflow-hidden bg-black/30">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                                />
                            </div>
                            <div className="p-8 text-left bg-gradient-to-br from-darkCard/90 to-slate-900/50">
                                <div className={`text-xs font-bold ${project.categoryColor === 'text-gray-500' ? 'text-blue-400' : project.categoryColor} mb-2 uppercase tracking-widest italic`}>
                                    {project.category}
                                </div>
                                <h4 className="text-xl font-bold text-white">{project.title}</h4>
                                <p className="text-sm opacity-70 mt-2 text-gray-300">{project.desc}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
