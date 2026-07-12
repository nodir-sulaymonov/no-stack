import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/* Появление при скролле */
export const Reveal = ({ children, delay = 0, y = 32, className = "" }) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay, ease: EASE }}
    >
        {children}
    </motion.div>
);

/* Контейнер со ступенчатой анимацией детей */
export const Stagger = ({ children, className = "", stagger = 0.1, delay = 0 }) => (
    <motion.div
        className={className}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
        {children}
    </motion.div>
);

export const StaggerItem = ({ children, className = "", y = 30 }) => (
    <motion.div
        className={className}
        variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
    >
        {children}
    </motion.div>
);

/* Счётчик с анимацией */
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export const Counter = ({ to = 0, duration = 1600, suffix = "", prefix = "", decimals = 0, className = "" }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let raf;
        let start;
        const step = (ts) => {
            if (start === undefined) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            setVal(to * easeOutCubic(p));
            if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [inView, to, duration]);

    return (
        <span ref={ref} className={className}>
            {prefix}{val.toFixed(decimals)}{suffix}
        </span>
    );
};

/* Бесконечная бегущая строка */
export const Marquee = ({ items, speed = 32, className = "" }) => (
    <div className={`marquee-pause mask-fade-x overflow-hidden ${className}`}>
        <div className="flex w-max animate-marquee" style={{ "--dur": `${speed}s` }}>
            {[...items, ...items].map((item, i) => (
                <span key={i} className="mx-6 flex items-center gap-3 whitespace-nowrap">
                    {item}
                </span>
            ))}
        </div>
    </div>
);

/* 3D-наклон карточки за курсором */
export const TiltCard = ({ children, className = "", max = 7 }) => {
    const ref = useRef(null);

    const onMove = (e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-6px)`;
    };
    const reset = () => {
        if (ref.current) ref.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    };

    return (
        <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className={className} style={{ transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)", willChange: "transform" }}>
            {children}
        </div>
    );
};

/* Магнитная кнопка (притягивается к курсору) */
export const Magnetic = ({ children, strength = 0.35, className = "" }) => {
    const ref = useRef(null);

    const onMove = (e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const reset = () => {
        if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
    };

    return (
        <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className={`inline-block ${className}`} style={{ transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)", willChange: "transform" }}>
            {children}
        </div>
    );
};
