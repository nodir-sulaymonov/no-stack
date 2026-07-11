import React from "react";
import { logo } from "../assets";
import { scrollToTop } from "../helpers/scrollTop";
import { useTranslation } from "react-i18next";

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="bg-gradient-to-t from-darkBg via-slate-950 to-darkBg py-20 border-t border-white/10 relative z-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="text-center md:text-left">
                        <div className="mb-4 h-28 cursor-pointer hover:opacity-80 transition-opacity" onClick={scrollToTop}>
                            <img src={logo} alt="NoStack Logo" className="h-auto w-48 object-contain" />
                        </div>
                        <p className="max-w-xs opacity-50 text-sm font-semibold text-gray-300">
                            {t('footer.description')}
                        </p>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-6">
                        <div className="flex gap-6">
                            <a
                                href="https://t.me/s_nodir"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="size-14 rounded-full border-2 border-white/20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 hover:from-primary hover:to-secondary hover:border-primary/50 flex items-center justify-center transition-all group shadow-lg hover:shadow-primary/30"
                                aria-label="Telegram"
                            >
                                <svg className="w-7 h-7 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                                </svg>
                            </a>
                        </div>
                        <div className="text-sm font-bold opacity-30 text-gray-400">{t('footer.copyright')}</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
