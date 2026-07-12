import React from "react";
import { useTranslation } from "react-i18next";
import { Reveal, Marquee } from "./ui/motion";

const Testimonials = () => {
    const { t } = useTranslation();

    const testimonials = [
        { name: t('testimonials.testimonial1.name'), role: t('testimonials.testimonial1.role'), content: t('testimonials.testimonial1.content') },
        { name: t('testimonials.testimonial2.name'), role: t('testimonials.testimonial2.role'), content: t('testimonials.testimonial2.content') },
        { name: t('testimonials.testimonial3.name'), role: t('testimonials.testimonial3.role'), content: t('testimonials.testimonial3.content') },
        { name: t('testimonials.testimonial4.name'), role: t('testimonials.testimonial4.role'), content: t('testimonials.testimonial4.content') }
    ];

    const Card = ({ item }) => (
        <div className="w-[360px] whitespace-normal soft-card rounded-3xl p-7 mx-1">
            <div className="flex gap-0.5 mb-4 text-amber-400 text-lg">★★★★★</div>
            <p className="text-slate-700 leading-relaxed mb-6">"{item.content}"</p>
            <div className="flex items-center gap-4 pt-5 border-t border-slate-100">
                <div className="size-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                    {item.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                    <div className="font-bold text-ink text-sm">{item.name}</div>
                    <div className="text-xs text-slate-500">{item.role}</div>
                </div>
            </div>
        </div>
    );

    const items = testimonials.map((item, i) => <Card key={i} item={item} />);

    return (
        <section id="testimonials" className="py-12 md:py-16 overflow-hidden">
            <Reveal className="mb-14 text-center px-6">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-primary text-xs font-bold uppercase tracking-widest mb-5">{t('testimonials.badge')}</span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5 text-ink">{t('testimonials.title')}</h2>
                <p className="max-w-2xl mx-auto text-body">{t('testimonials.subtitle')}</p>
            </Reveal>

            <Marquee items={items} speed={45} />
        </section>
    );
};

export default Testimonials;
