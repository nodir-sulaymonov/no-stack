import React from "react";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import ctaBg from "../assets/cta-bg.jpg";
import { Reveal } from "./ui/motion";

const Cta = () => {
    const { t } = useTranslation();

    return (
        <section className="py-8 md:py-12 max-w-7xl mx-auto px-6">
            <Reveal>
                <div className="relative overflow-hidden rounded-[40px] px-8 py-16 md:py-20 text-center shadow-2xl shadow-primary/30">
                    {/* фоновое фото */}
                    <img
                        src={ctaBg}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                    {/* градиентный оверлей поверх фото (мягче, фото виднее) */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-secondary/65 to-accent/70 pointer-events-none"></div>
                    {/* декоративные пятна */}
                    <div className="blob w-[320px] h-[320px] bg-white/25 top-[-120px] left-[-60px]"></div>
                    <div className="blob w-[300px] h-[300px] bg-white/15 bottom-[-120px] right-[-40px]"></div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 tracking-tight leading-tight">{t('cta.title')}</h2>
                        <p className="text-white/90 text-lg mb-9">{t('cta.subtitle')}</p>
                        <Link
                            to="feedback"
                            smooth={true}
                            duration={1000}
                            className="group inline-flex items-center gap-2 bg-white text-primary px-9 py-4 rounded-2xl font-extrabold shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
                        >
                            {t('cta.button')}
                            <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </Reveal>
        </section>
    );
};

export default Cta;
