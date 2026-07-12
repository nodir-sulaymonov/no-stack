import React from "react";
import { useTranslation } from "react-i18next";
import { mubert, flexobo, bot_telegram } from "../assets";
import { Reveal, Stagger, StaggerItem } from "./ui/motion";

const Portfolio = () => {
    const { t } = useTranslation();

    const projects = [
        {
            category: t('portfolio.flexoboCat'),
            title: t('portfolio.flexoboTitle'),
            desc: t('portfolio.flexoboDesc'),
            img: flexobo,
            link: "https://t.me/FLEXOBO_bot",
            badge: "bg-blue-50 text-blue-600"
        },
        {
            category: t('portfolio.telegramTWA'),
            title: t('portfolio.telegramProjectTitle'),
            desc: t('portfolio.telegramProjectDesc'),
            img: bot_telegram,
            link: "https://t.me/s_nodir",
            badge: "bg-violet-50 text-violet-600"
        },
        {
            category: t('portfolio.enterpriseWeb'),
            title: t('portfolio.webProjectTitle'),
            desc: t('portfolio.webProjectDesc'),
            img: mubert,
            link: "https://mubert.com/",
            badge: "bg-pink-50 text-pink-600"
        }
    ];

    return (
        <section id="portfolio" className="py-12 md:py-16" name="портфолио">
            <div className="max-w-7xl mx-auto px-6">
                <Reveal className="mb-14 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-primary text-xs font-bold uppercase tracking-widest mb-5">{t('portfolio.badge')}</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">{t('portfolio.title')}</h2>
                </Reveal>

                <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {projects.map((project, i) => (
                        <StaggerItem key={i} className="h-full">
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bento-ring group flex flex-col h-full overflow-hidden rounded-[26px] soft-card"
                            >
                                <div className="aspect-video overflow-hidden bg-slate-100 relative">
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className={`text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur ${project.badge}`}>{project.category}</span>
                                    </div>
                                </div>
                                <div className="p-7 flex flex-col flex-1">
                                    <h4 className="text-xl font-bold text-ink">{project.title}</h4>
                                    <p className="text-sm text-body mt-2 leading-relaxed flex-1">{project.desc}</p>
                                    <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
                                        {t('portfolio.view')}
                                        <span className="material-symbols-outlined text-lg">arrow_outward</span>
                                    </div>
                                </div>
                            </a>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
};

export default Portfolio;
