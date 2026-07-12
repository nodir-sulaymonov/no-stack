import React from "react";
import { Link } from "react-scroll";
import { logo } from "../assets";
import { scrollToTop } from "../helpers/scrollTop";
import { useTranslation } from "react-i18next";

const Footer = () => {
    const { t } = useTranslation();

    const navItems = [
        { name: t('nav.solutions'), to: 'solutions' },
        { name: t('nav.portfolio'), to: 'portfolio' },
        { name: t('nav.process'), to: 'process' },
        { name: t('nav.contacts'), to: 'feedback' }
    ];

    return (
        <footer className="bg-white pt-12 pb-8 border-t border-slate-200 relative z-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                    {/* Бренд */}
                    <div className="lg:col-span-1">
                        <div className="mb-4 cursor-pointer hover:opacity-80 transition-opacity inline-flex overflow-hidden" onClick={scrollToTop}>
                            <img src={logo} alt="NoStack Logo" className="h-16 w-60 object-cover" />
                        </div>
                        <p className="max-w-xs text-sm font-medium text-slate-500 leading-relaxed">
                            {t('footer.description')}
                        </p>
                        <a
                            href="https://t.me/s_nodir"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-transform"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                            @s_nodir
                        </a>
                    </div>

                    {/* Навигация */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-ink mb-5">{t('footer.navTitle')}</h4>
                        <ul className="space-y-3">
                            {navItems.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        smooth={true}
                                        duration={1000}
                                        className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors cursor-pointer"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Решения */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-ink mb-5">{t('services.badge')}</h4>
                        <ul className="space-y-3 text-sm font-semibold text-slate-500">
                            <li>{t('services.aiTitle')}</li>
                            <li>{t('services.telegramTitle')}</li>
                            <li>{t('services.webTitle')}</li>
                            <li>{t('services.mobileTitle')}</li>
                        </ul>
                    </div>

                    {/* Контакты */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-ink mb-5">{t('footer.contactsTitle')}</h4>
                        <ul className="space-y-4 text-sm font-semibold text-slate-500">
                            <li>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=41.27922438422593,69.24306264534574"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 hover:text-primary transition-colors"
                                >
                                    <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                                    Muqimi 3A, Tashkent
                                </a>
                            </li>
                            <li>
                                <a href="tel:+998907204005" className="flex items-center gap-3 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-primary text-xl">call</span>
                                    +998 (90) 720-40-05
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary text-xl">schedule</span>
                                {t('footer.hours')}
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-slate-400">{t('footer.copyright')}</div>
                    <div className="text-xs font-semibold text-slate-400">Made with <span className="text-red-400">♥</span> in Tashkent</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
