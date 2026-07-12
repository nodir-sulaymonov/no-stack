import { useState, useEffect } from 'react';
import { scrollToTop } from '../helpers/scrollTop';

const ScrollButton = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            const scrolled = document.documentElement.scrollTop;
            const heroHeight = window.innerHeight; // Высота hero блока (примерно высота экрана)
            
            // Появляется после hero блока (после прокрутки на 80% высоты экрана)
            // Исчезает только когда приближаемся к началу страницы (меньше 80% высоты экрана)
            // Остается видимой в футере и внизу страницы
            if (scrolled > heroHeight * 0.8) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisible);
        toggleVisible(); // Проверяем при монтировании

        return () => {
            window.removeEventListener('scroll', toggleVisible);
        };
    }, []);

    if (!visible) return null;

    return (
        <div className='fixed right-8 bottom-10 z-50'>
            <button
                onClick={scrollToTop}
                className="size-14 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center transition-all shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 group"
                aria-label="Scroll to top"
            >
                <span className="material-symbols-outlined text-2xl group-hover:-translate-y-1 transition-transform">
                    arrow_upward
                </span>
            </button>
        </div>
    );
};

export default ScrollButton;
