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

    return (
        <section id="feedback" className="py-32 bg-gradient-to-b from-darkBg via-slate-900/50 to-darkBg border-y border-primary/20 reveal" ref={revealRef} name="контакты">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black mb-6 italic tracking-tight text-white">{t('contact.title')}</h2>
                    <p className="opacity-60 text-gray-300">{t('contact.subtitle')}</p>
                </div>
                {submitted ? (
                    <div className="glass-card p-8 md:p-12 rounded-[40px] shadow-2xl text-center">
                        <p className="text-green-500 text-xl font-bold">{t('contact.success')}</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12 rounded-[40px] shadow-2xl space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase opacity-50 ml-2 text-gray-300">{t('contact.name')}</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder={t('contact.namePlaceholder')}
                                    required
                                    className="w-full bg-white/5 text-white placeholder:text-gray-500 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase opacity-50 ml-2 text-gray-300">{t('contact.contact')}</label>
                                <input
                                    type="text"
                                    name="contact"
                                    placeholder={t('contact.contactPlaceholder')}
                                    required
                                    className="w-full bg-white/5 text-white placeholder:text-gray-500 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase opacity-50 ml-2 text-gray-300">{t('contact.solutionType')}</label>
                            <select
                                name="solution_type"
                                className="w-full bg-white/5 text-white border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary outline-none transition-all appearance-none"
                            >
                                <option className="bg-darkBg">{t('contact.solutionOptions.ai')}</option>
                                <option className="bg-darkBg">{t('contact.solutionOptions.telegram')}</option>
                                <option className="bg-darkBg">{t('contact.solutionOptions.web')}</option>
                                <option className="bg-darkBg">{t('contact.solutionOptions.complex')}</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase opacity-50 ml-2 text-gray-300">{t('contact.projectDesc')}</label>
                            <textarea
                                name="message"
                                rows="4"
                                placeholder={t('contact.projectPlaceholder')}
                                required
                                className="w-full bg-white/5 text-white placeholder:text-gray-500 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/30 hover:scale-[1.02] transition-all uppercase tracking-widest"
                        >
                            {t('contact.submit')}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
};

export default Contact;
