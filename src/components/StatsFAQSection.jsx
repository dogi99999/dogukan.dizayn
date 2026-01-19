import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const StatsFAQSection = () => {
    const { t } = useLanguage();

    // Stats Data
    const rawStats = t('stats', { returnObjects: true });
    const stats = Array.isArray(rawStats) ? rawStats : [];

    // FAQ Data
    const rawFaqs = t('faq.items', { returnObjects: true });
    const faqs = Array.isArray(rawFaqs) ? rawFaqs : [];

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-brand-black w-full relative border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32 border-b border-white/10 pb-16">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center relative group"
                        >
                            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</h3>
                            <p className="text-sm text-gray-400 uppercase tracking-wide">{stat.label}</p>

                            {/* Vertical divider for desktop, except last item */}
                            {index !== stats.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -translate-y-1/2 right-0 w-[1px] h-12 bg-white/10"></div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold text-white mb-4">{t('faq.title')}</h2>
                        <p className="text-text-gray">{t('faq.subtitle')}</p>
                    </motion.div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + (index * 0.1) }}
                                className="border-b border-white/10"
                            >
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full py-6 flex items-center justify-between text-left group"
                                >
                                    <span className="text-lg font-medium text-white group-hover:text-brand-orange transition-colors">
                                        {faq.question}
                                    </span>
                                    <div className={`p-1 rounded-full border border-white/20 transition-all duration-300 ${activeIndex === index ? 'rotate-180 bg-white text-black' : 'text-white'}`}>
                                        {activeIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-6 text-text-gray leading-relaxed text-sm md:text-base">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default StatsFAQSection;
