import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Testimonials = () => {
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

    const testimonials = [
        {
            name: t('testimonials.testimonial1.name'),
            role: t('testimonials.testimonial1.role'),
            content: t('testimonials.testimonial1.content'),
            rating: 5
        },
        {
            name: t('testimonials.testimonial2.name'),
            role: t('testimonials.testimonial2.role'),
            content: t('testimonials.testimonial2.content'),
            rating: 5
        },
        {
            name: t('testimonials.testimonial3.name'),
            role: t('testimonials.testimonial3.role'),
            content: t('testimonials.testimonial3.content'),
            rating: 5
        },
        {
            name: t('testimonials.testimonial4.name'),
            role: t('testimonials.testimonial4.role'),
            content: t('testimonials.testimonial4.content'),
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className="py-32 bg-gradient-to-b from-darkBg via-slate-900/30 to-darkBg reveal" ref={revealRef}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-5xl font-extrabold tracking-tight mb-6 italic text-white">{t('testimonials.title')}</h2>
                    <p className="opacity-80 max-w-2xl mx-auto text-gray-300">
                        {t('testimonials.subtitle')}
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden p-8 bg-gradient-to-br from-darkCard via-slate-900/50 to-darkCard rounded-3xl border border-white/10 card-glow hover:border-primary/30 hover:scale-[1.02] transition-all duration-300"
                        >
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-lg">★</span>
                                ))}
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed text-lg italic">
                                "{testimonial.content}"
                            </p>
                            <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                                <div className="size-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <div className="font-bold text-white">{testimonial.name}</div>
                                    <div className="text-sm text-gray-400 opacity-80">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
