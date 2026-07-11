import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const Process = () => {
    const { t } = useTranslation();
    const revealRef = useRef(null);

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

        if (revealRef.current) {
            observer.observe(revealRef.current);
        }

        return () => {
            if (revealRef.current) {
                observer.unobserve(revealRef.current);
            }
        };
    }, []);

    const steps = [
        {
            number: 1,
            title: t('process.step1Title'),
            desc: t('process.step1Desc')
        },
        {
            number: 2,
            title: t('process.step2Title'),
            desc: t('process.step2Desc')
        },
        {
            number: 3,
            title: t('process.step3Title'),
            desc: t('process.step3Desc')
        },
        {
            number: 4,
            title: t('process.step4Title'),
            desc: t('process.step4Desc')
        }
    ];

    return (
        <section id="process" className="py-32 max-w-7xl mx-auto px-6 bg-gradient-to-b from-darkBg via-slate-900/30 to-darkBg reveal" ref={revealRef}>
            <h2 className="text-4xl font-bold mb-16 text-center text-white">{t('process.title')}</h2>
            <div className="relative step-line pl-12 space-y-16">
                {steps.map((step) => (
                    <div key={step.number} className="relative">
                        <div className="absolute -left-12 size-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                            {step.number}
                        </div>
                        <h4 className="text-2xl font-bold mb-2 italic text-primary">{step.title}</h4>
                        <p className="opacity-60 max-w-2xl text-gray-300">{step.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Process;
