import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CTASection = () => {
    const { t } = useLanguage();

    return (
        <section className="relative py-32 bg-brand-black overflow-hidden flex flex-col items-center text-center px-6">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-4xl mx-auto"
            >
                <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
                    {t('ctaSection.title')} <span className="text-brand-orange">{t('ctaSection.titleHighlight')}</span> <br />
                    <span className="text-brand-orange">{t('ctaSection.titleEnd')}</span>
                </h2>

                <p className="text-text-gray text-lg md:text-xl mb-12 max-w-2xl mx-auto">
                    {t('ctaSection.subtitle')}
                </p>

                <motion.a
                    href={`https://wa.me/905549118532?text=${encodeURIComponent(t('ctaSection.whatsappMessage'))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white text-lg font-bold rounded hover:bg-opacity-90 transition-all overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {/* Shimmer Effect */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[-20deg]"></div>

                    {t('ctaSection.cta')}
                    <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.a>
            </motion.div>
        </section>
    );
};

export default CTASection;
