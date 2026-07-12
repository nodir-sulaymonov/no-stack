import { useState } from 'react';
import { Link } from 'react-scroll';
import { scrollToTop } from '../helpers/scrollTop';
import { motion, AnimatePresence } from 'framer-motion';
import { logo } from '../assets';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './language-switcher';

const Navbar = () => {
    const { t } = useTranslation();
    const [toggle, setToggle] = useState(false);

    const handleClick = () => setToggle(!toggle);

    const menuVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
    };

    const navItems = [
        { name: t('nav.solutions'), to: 'solutions' },
        { name: t('nav.portfolio'), to: 'portfolio' },
        { name: t('nav.process'), to: 'process' },
        { name: t('nav.contacts'), to: 'feedback' }
    ];

    return (
        <header className="fixed top-0 w-full z-[100] backdrop-blur-xl border-b border-slate-200/70 bg-white/70 shadow-sm shadow-slate-200/50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div onClick={scrollToTop} className="flex items-center cursor-pointer hover:opacity-80 transition-opacity overflow-hidden">
                    <img src={logo} alt="NoStack Logo" className="h-14 w-56 object-cover" />
                </div>

                <nav className="hidden lg:flex items-center gap-9 text-[17px] font-bold tracking-wide">
                    {navItems.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            smooth={true}
                            duration={1000}
                            className="text-slate-600 hover:text-primary transition-all cursor-pointer relative group"
                        >
                            {item.name}
                            <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <LanguageSwitcher />
                    <a
                        href="https://t.me/s_nodir"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-7 py-3 rounded-full font-bold text-[17px] tracking-wide transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 cursor-pointer"
                    >
                        {t('nav.contact')}
                    </a>

                    {/* Мобильный бургер */}
                    <button
                        className="lg:hidden p-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition-all"
                        onClick={handleClick}
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined text-xl text-slate-700 block leading-none">
                            {toggle ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Мобильное меню */}
            <AnimatePresence>
                {toggle && (
                    <motion.div
                        key="mobile-menu"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={menuVariants}
                        className="fixed top-20 left-0 w-full bg-white/95 backdrop-blur-xl shadow-xl px-6 py-6 z-40 lg:hidden border-b border-slate-200"
                    >
                        <ul className="flex flex-col gap-1">
                            {navItems.map((item) => (
                                <li key={item.to} className="border-b border-slate-100 last:border-0">
                                    <Link
                                        to={item.to}
                                        smooth={true}
                                        duration={1000}
                                        className="block py-3 text-slate-800 text-lg font-bold hover:text-primary transition-all cursor-pointer"
                                        onClick={handleClick}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-4">
                                <a
                                    href="https://t.me/s_nodir"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full bg-gradient-to-r from-primary to-secondary text-white px-6 py-3.5 rounded-full font-bold text-base text-center tracking-wide transition-all shadow-lg shadow-primary/25 cursor-pointer"
                                    onClick={handleClick}
                                >
                                    {t('nav.contact')}
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
