import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle2 } from 'lucide-react';

const Founder = () => {
    const { t } = useLanguage();
    const bullets = t('founder.bullets') || []; // Fallback empty array

    return (
        <section id="founder" className="py-20 md:py-32 w-full bg-brand-black border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        {/* Decorative Elements */}
                        <div className="absolute top-[-20px] left-[-20px] w-24 h-24 border-t-2 border-l-2 border-brand-orange/30 rounded-tl-3xl ml-4 mt-4" />
                        <div className="absolute bottom-[-20px] right-[-20px] w-24 h-24 border-b-2 border-r-2 border-brand-orange/30 rounded-br-3xl mr-4 mb-4" />

                        <div className="rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-in-out relative z-10 aspect-[4/5] bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] flex items-center justify-center group border border-white/5">
                            <img
                                src="/founder.jpg"
                                alt="Doğukan"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-brand-orange font-semibold tracking-wider uppercase text-sm mb-2 block">
                                {t('founder.eyebrow')}
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                {t('founder.title')}
                            </h2>
                            <p className="text-xl text-text-gray font-light leading-relaxed">
                                {t('founder.body')}
                            </p>
                        </div>

                        <div className="space-y-4">
                            {Array.isArray(bullets) && bullets.map((bullet, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (idx * 0.1) }}
                                    className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-brand-orange/30 transition-colors"
                                >
                                    <CheckCircle2 className="text-brand-orange shrink-0 mt-0.5" size={20} />
                                    <span className="text-white/90 font-medium">{bullet}</span>
                                </motion.div>
                            ))}
                        </div>

                        <motion.a
                            href="#contact"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white text-lg font-bold rounded hover:bg-opacity-90 transition-all mt-8"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {t('founder.cta')}
                        </motion.a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Founder;
