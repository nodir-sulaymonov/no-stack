import React from "react";
import { useTranslation } from "react-i18next";
import {
    SiPython, SiReact, SiNextdotjs, SiOpenai, SiLangchain, SiTelegram,
    SiNodedotjs, SiPostgresql, SiDocker, SiTypescript, SiAmazonwebservices
} from "react-icons/si";
import { Marquee } from "./ui/motion";

const tech = [
    { name: "Python", Icon: SiPython, color: "#3776AB" },
    { name: "React", Icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", Icon: SiNextdotjs, color: "#0F172A" },
    { name: "OpenAI", Icon: SiOpenai, color: "#10A37F" },
    { name: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
    { name: "Telegram API", Icon: SiTelegram, color: "#26A5E4" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    { name: "AWS", Icon: SiAmazonwebservices, color: "#FF9900" }
];

const TechStack = () => {
    const { t } = useTranslation();

    const items = tech.map(({ name, Icon, color }) => (
        <span className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <Icon size={22} style={{ color }} />
            <span className="text-base font-bold text-slate-600">{name}</span>
        </span>
    ));

    return (
        <section className="py-10 border-y border-slate-200/70 bg-white/50 backdrop-blur">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">{t('techstack.label')}</p>
                <Marquee items={items} speed={34} />
            </div>
        </section>
    );
};

export default TechStack;
