import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const Contact = () => {
    const { t } = useTranslation();
    const [submitted, setSubmitted] = useState(false);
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

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        fetch("https://formspree.io/f/xeozajbn", {
            method: "POST",
            body: new FormData(form),
            headers: {
                Accept: "application/json",
            },
        })
            .then((response) => {
                if (response.ok) {
                    setSubmitted(true);
                    form.reset();
                } else {
                    alert("Произошла ошибка отправки.");
                }
            })
            .catch(() => alert("Ошибка соединения"));
    };

    const inputClass = "w-full bg-slate-50 text-ink placeholder:text-slate-400 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-all";
    const labelClass = "text-xs font-bold uppercase tracking-wide text-slate-500 ml-1";

    return (
        <section id="feedback" className="py-12 md:py-16 relative overflow-hidden reveal" ref={revealRef} name="контакты">
            <div className="blob w-[380px] h-[380px] bg-blue-200 top-[10%] right-[-100px] animate-blob"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-14">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-primary text-xs font-bold uppercase tracking-widest mb-5">{t('contact.badge')}</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-ink">{t('contact.title')}</h2>
                    <p className="text-body max-w-xl mx-auto">{t('contact.subtitle')}</p>
                </div>
                <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                    {/* Левая часть — форма */}
                    {submitted ? (
                        <div className="soft-card p-8 md:p-12 rounded-[36px] flex flex-col items-center justify-center text-center gap-4">
                            <div className="size-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                <span className="material-symbols-outlined text-4xl">check_circle</span>
                            </div>
                            <p className="text-emerald-600 text-xl font-bold">{t('contact.success')}</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="soft-card p-8 md:p-10 rounded-[36px] space-y-5">
                            <div className="grid md:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label className={labelClass}>{t('contact.name')}</label>
                                    <input type="text" name="name" placeholder={t('contact.namePlaceholder')} required className={inputClass} />
                                </div>
                                <div className="space-y-2">
                                    <label className={labelClass}>{t('contact.contact')}</label>
                                    <input type="text" name="contact" placeholder={t('contact.contactPlaceholder')} required className={inputClass} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className={labelClass}>{t('contact.solutionType')}</label>
                                <select name="solution_type" className={`${inputClass} appearance-none cursor-pointer`}>
                                    <option>{t('contact.solutionOptions.ai')}</option>
                                    <option>{t('contact.solutionOptions.telegram')}</option>
                                    <option>{t('contact.solutionOptions.web')}</option>
                                    <option>{t('contact.solutionOptions.complex')}</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className={labelClass}>{t('contact.projectDesc')}</label>
                                <textarea name="message" rows="4" placeholder={t('contact.projectPlaceholder')} required className={`${inputClass} resize-none`}></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 hover:-translate-y-0.5 hover:shadow-primary/40 transition-all inline-flex items-center justify-center gap-2"
                            >
                                {t('contact.submit')}
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </form>
                    )}

                    {/* Правая часть — Google карта */}
                    <div className="relative rounded-[36px] overflow-hidden soft-card min-h-[420px] lg:min-h-full">
                        <iframe
                            title="NoStack — Muqimi 3A"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d414.4966567533884!2d69.24279273473066!3d41.27908262579827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0046e08999%3A0x3717e5552e829a69!2sNostack!5e0!3m2!1sru!2s!4v1783877343481!5m2!1sru!2s"
                            className="absolute inset-0 w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                        {/* Плашка с адресом */}
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Nostack&query_place_id=0x38ae8b0046e08999:0x3717e5552e829a69"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute bottom-5 left-5 right-5 md:right-auto bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl px-5 py-4 rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 transition-transform group z-20"
                        >
                            <div className="size-11 flex-shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                <span className="material-symbols-outlined">location_on</span>
                            </div>
                            <div className="text-left">
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{t('contact.officeLabel')}</div>
                                <div className="font-bold text-ink group-hover:text-primary transition-colors">Muqimi 3A, Tashkent</div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
