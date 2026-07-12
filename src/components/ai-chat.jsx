import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const AiChat = () => {
    const { t } = useTranslation();

    // Сценарий диалога
    const script = [
        { from: "user", text: t("hero.chatUser") },
        { from: "bot", text: t("hero.chatBot") },
        { from: "user", text: t("hero.chatUser2") },
        { from: "bot", text: t("hero.chatBot2") },
        { from: "result", text: t("hero.chatResult") }
    ];

    // Кадры: какие сообщения показаны + печатает ли бот + длительность
    const frames = [
        { msgs: [0], typing: false, dur: 1100 },
        { msgs: [0], typing: true, dur: 1300 },
        { msgs: [0, 1], typing: false, dur: 1300 },
        { msgs: [0, 1, 2], typing: false, dur: 1000 },
        { msgs: [0, 1, 2], typing: true, dur: 1300 },
        { msgs: [0, 1, 2, 3], typing: false, dur: 900 },
        { msgs: [0, 1, 2, 3, 4], typing: false, dur: 3000 }
    ];

    const [frame, setFrame] = useState(0);

    useEffect(() => {
        const id = setTimeout(() => setFrame((f) => (f + 1) % frames.length), frames[frame].dur);
        return () => clearTimeout(id);
    }, [frame]);

    const current = frames[frame];

    const Bubble = ({ item }) => {
        if (item.from === "result") {
            return (
                <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 font-bold text-sm px-4 py-2 rounded-full border border-emerald-100"
                >
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                    {item.text}
                </motion.div>
            );
        }
        const isUser = item.from === "user";
        return (
            <motion.div
                layout
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={
                    isUser
                        ? "bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-slate-600 max-w-[85%] self-start"
                        : "bg-gradient-to-r from-primary to-secondary text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm max-w-[85%] self-end"
                }
            >
                {item.text}
            </motion.div>
        );
    };

    return (
        <div className="soft-card rounded-3xl p-6 col-span-2">
            {/* Шапка */}
            <div className="flex items-center gap-2 mb-4">
                <div className="size-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
                    <span className="material-symbols-outlined text-lg">smart_toy</span>
                </div>
                <div className="font-bold text-ink text-sm">AI Assistant</div>
                <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    online
                </span>
            </div>

            {/* Лента сообщений — фиксированная высота, сообщения снизу */}
            <div className="flex flex-col gap-2.5 justify-end h-[280px] overflow-hidden">
                <AnimatePresence mode="popLayout">
                    {current.msgs.map((mi) => (
                        <Bubble key={mi} item={script[mi]} />
                    ))}
                    {current.typing && (
                        <motion.div
                            key="typing"
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="bg-slate-100 rounded-2xl rounded-tr-sm px-4 py-3 self-end flex items-center gap-1"
                        >
                            <span className="size-2 rounded-full bg-slate-400 typing-dot"></span>
                            <span className="size-2 rounded-full bg-slate-400 typing-dot" style={{ animationDelay: "0.2s" }}></span>
                            <span className="size-2 rounded-full bg-slate-400 typing-dot" style={{ animationDelay: "0.4s" }}></span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AiChat;
