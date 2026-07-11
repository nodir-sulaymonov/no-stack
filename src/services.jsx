import { motion } from "framer-motion";

const services = [
    {
        title: "AI-ассистенты",
        desc: "Внедрение интеллектуальных помощников для поддержки клиентов и автоматизации задач.",
    },
    {
        title: "Разработка сайтов",
        desc: "Создание адаптивных, быстрых и продающих сайтов под ключ.",
    },
    {
        title: "Telegram-боты",
        desc: "Разработка ботов для автоматизации процессов, поддержки, HR и маркетинга."
    }
];

export default function Services() {
    return (
        <section className="py-16 bg-gray-50 px-4">
            <motion.div
                initial="hidden"
                whileInView="visible"
                transition={{ staggerChildren: 0.2 }}
                className="max-w-5xl mx-auto text-center"
            >
                <h2 className="text-3xl font-bold mb-10">Наши услуги</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                        >
                            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                            <p className="text-gray-600">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
