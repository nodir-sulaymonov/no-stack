import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const languages = [
        { code: 'ru', name: 'Руc', flag: '🇷🇺' },
        { code: 'en', name: 'En', flag: '🇬🇧' },
        { code: 'uz', name: "O'z", flag: '🇺🇿' }
    ];

    const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

    const changeLanguage = (langCode) => {
        i18n.changeLanguage(langCode);
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-white font-semibold"
                aria-label="Change language"
            >
                <span className="text-xl">{currentLanguage.flag}</span>
                <span className="hidden md:inline text-sm">{currentLanguage.name}</span>
                <span className="material-symbols-outlined text-sm">
                    {isOpen ? 'expand_less' : 'expand_more'}
                </span>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-darkCard border border-white/10 rounded-2xl shadow-xl overflow-hidden z-50">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => changeLanguage(lang.code)}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/5 transition-all ${
                                i18n.language === lang.code ? 'bg-primary/10 text-primary' : 'text-white'
                            }`}
                        >
                            <span className="text-xl">{lang.flag}</span>
                            <span className="font-semibold">{lang.name}</span>
                            {i18n.language === lang.code && (
                                <span className="material-symbols-outlined text-sm ml-auto">check</span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
