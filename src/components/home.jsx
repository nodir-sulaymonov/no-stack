import React from "react";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { hero } from "../assets";
import AiChat from "./ai-chat";

const Home = () => {
    const { t } = useTranslation();

    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden" name="главная">
            {/* Анимированный градиентный фон */}
            <div className="absolute inset-0 z-0 dot-grid">
                <div className="blob w-[460px] h-[460px] bg-blue-300 top-[-80px] left-[-100px] animate-blob"></div>
                <div className="blob w-[400px] h-[400px] bg-violet-300 top-[5%] right-[-80px] animate-blob" style={{ animationDelay: '3s' }}></div>
                <div className="blob w-[380px] h-[380px] bg-pink-200 bottom-[-100px] left-[35%] animate-blob" style={{ animationDelay: '6s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center relative z-10 w-full">
                {/* Левая часть — без анимаций */}
                <div>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur border border-slate-200 shadow-sm text-primary text-xs font-bold mb-7">
                        <span className="inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        {t('hero.badge')}
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-7 text-ink">
                        {t('hero.title')}{" "}
                        <span className="gradient-text">{t('hero.titleHighlight')}</span>
                        <br />
                        {t('hero.titleEnd')}
                    </h1>

                    <p className="text-lg text-body mb-9 max-w-xl leading-relaxed">
                        {t('hero.description')}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <Link
                            to="feedback"
                            smooth={true}
                            duration={1000}
                            className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-shadow inline-flex items-center gap-2 cursor-pointer"
                        >
                            {t('hero.ctaPrimary')}
                            <span className="material-symbols-outlined text-xl">arrow_forward</span>
                        </Link>
                        <Link
                            to="portfolio"
                            smooth={true}
                            duration={1000}
                            className="bg-white/80 backdrop-blur text-ink border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:border-primary/40 hover:text-primary transition-all inline-block cursor-pointer shadow-sm"
                        >
                            {t('hero.ctaSecondary')}
                        </Link>
                    </div>

                    {/* Мини-доверие (статично) */}
                    <div className="flex items-center gap-6 mt-10">
                        <div>
                            <div className="text-2xl font-extrabold text-ink">50+</div>
                            <div className="text-xs text-slate-500 font-semibold">{t('stats.projects')}</div>
                        </div>
                        <div className="w-px h-10 bg-slate-200"></div>
                        <div>
                            <div className="text-2xl font-extrabold text-ink">4.9</div>
                            <div className="text-xs text-slate-500 font-semibold">{t('hero.ratingLabel')}</div>
                        </div>
                        <div className="w-px h-10 bg-slate-200"></div>
                        <div>
                            <div className="text-2xl font-extrabold text-ink">24/7</div>
                            <div className="text-xs text-slate-500 font-semibold">{t('stats.support')}</div>
                        </div>
                    </div>
                </div>

                {/* Правая часть — bento-кластер */}
                <motion.div
                    className="grid grid-cols-2 gap-4"
                    initial="hidden"
                    animate="show"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
                >
                    {/* Главная картинка — статичная */}
                    <motion.div
                        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
                        className="col-span-2 relative rounded-3xl overflow-hidden soft-card p-0"
                    >
                        <img src={hero} alt="AI Concept" className="w-full h-56 md:h-64 object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
                        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-primary bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow">
                            <span className="material-symbols-outlined text-sm">auto_awesome</span>
                            AI-powered
                        </span>
                    </motion.div>

                    {/* AI-чат карточка (анимированный диалог) */}
                    <motion.div
                        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
                        className="col-span-2"
                    >
                        <AiChat />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Home;
