import React, { useEffect, useRef } from "react";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { hero, img } from "../assets";

const Home = () => {
    const { t } = useTranslation();
    const revealRef1 = useRef(null);
    const revealRef2 = useRef(null);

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

        const refs = [revealRef1, revealRef2];
        refs.forEach(ref => {
            if (ref.current) {
                observer.observe(ref.current);
            }
        });

        return () => {
            refs.forEach(ref => {
                if (ref.current) {
                    observer.unobserve(ref.current);
                }
            });
        };
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" name="главная">
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                    style={{
                        backgroundImage: `url(${img})`
                    }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-purple-600/30 to-secondary/40"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-transparent"></div>
                <div className="absolute inset-0 tech-grid opacity-50"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <div className="reveal" ref={revealRef1}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        {t('hero.badge')}
                    </div>
                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-none mb-8">
                        {t('hero.title')} <br /><span className="gradient-text">{t('hero.titleHighlight')}</span> {t('hero.titleEnd')}
                    </h1>
                    <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed font-medium">
                        {t('hero.description')}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="feedback"
                            smooth={true}
                            duration={1000}
                            className="bg-primary text-white px-8 py-4 rounded-2xl font-extrabold shadow-2xl hover:scale-105 transition-transform inline-block cursor-pointer"
                        >
                            {t('hero.ctaPrimary')}
                        </Link>
                        <Link
                            to="portfolio"
                            smooth={true}
                            duration={1000}
                            className="bg-darkCard text-white border border-white/10 px-8 py-4 rounded-2xl font-extrabold hover:bg-white/5 transition-all inline-block cursor-pointer"
                        >
                            {t('hero.ctaSecondary')}
                        </Link>
                    </div>
                </div>
                <div className="reveal" ref={revealRef2} style={{ transitionDelay: '300ms' }}>
                    <div className="animate-float">
                        <img
                            src={hero}
                            alt="AI Concept"
                            className="rounded-[40px] shadow-2xl border border-white/10 w-full"
                        />
                    </div>
                    <div className="absolute -bottom-10 -left-10 glass-card p-6 rounded-3xl hidden md:block animate-pulse">
                        <div className="flex items-center gap-4">
                            <div className="size-12 bg-emerald-500/20 text-emerald-500 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined">trending_up</span>
                            </div>
                            <div>
                                <div className="text-2xl font-bold">+240%</div>
                                <div className="text-[10px] uppercase font-bold opacity-50">{t('hero.statsGrowth')}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
