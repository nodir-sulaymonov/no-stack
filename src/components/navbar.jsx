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
        { name: t('nav.faq'), to: 'faq' },
        { name: t('nav.contacts'), to: 'feedback' }
    ];

    return (
        <header className="fixed top-0 w-full z-[100] backdrop-blur-xl border-b border-white/10 bg-darkBg/80 shadow-lg shadow-black/20">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div onClick={scrollToTop} className="flex items-center gap-3 cursor-pointer h-fill hover:opacity-80 transition-opacity">
                    <img src={logo} alt="NoStack Logo" className="h-fill w-48 object-contain" />
                </div>
                
                <nav className="hidden lg:flex items-center gap-10 text-base font-bold tracking-wide">
                    {navItems.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            smooth={true}
                            duration={1000}
                            className="text-white/80 hover:text-primary hover:scale-105 transition-all cursor-pointer relative group"
                        >
                            {item.name}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                        </Link>
                    ))}
                </nav>
                
                <div className="flex items-center gap-4">
                    <LanguageSwitcher />
                    <a
                        href="https://t.me/s_nodir"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden lg:block bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-base tracking-wide transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:scale-105 cursor-pointer"
                    >
                        {t('nav.contact')}
                    </a>
                    
                    {/* Мобильный бургер */}
                    <button
                        className="lg:hidden p-2 rounded-full border border-white/10 hover:bg-white/5 transition-all"
                        onClick={handleClick}
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined text-sm text-white">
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
                        className="fixed top-20 left-0 w-full bg-darkCard shadow-md px-6 py-4 z-40 lg:hidden border-b border-white/10"
                    >
                        <ul className="flex flex-col gap-4">
                            {navItems.map((item) => (
                                <li
                                    key={item.to}
                                    className="py-2 border-b border-white/10"
                                >
                                    <Link
                                        to={item.to}
                                        smooth={true}
                                        duration={1000}
                                        className="text-white text-lg font-bold hover:text-primary transition-all cursor-pointer"
                                        onClick={handleClick}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-4">
                                <div className="pt-2">
                                    <LanguageSwitcher />
                                </div>
                                <a
                                    href="https://t.me/s_nodir"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-base text-center tracking-wide transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 cursor-pointer"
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
