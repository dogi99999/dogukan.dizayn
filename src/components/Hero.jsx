import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-brand-black">
            {/* Background Effects */}
            <ParticleBackground />
            <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
            <div className="absolute inset-0 z-0 bg-hero-glow"></div>
            <div className="absolute inset-0 z-0 bg-grid-pattern opacity-[0.03] bg-[length:40px_40px]"></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-center justify-center mb-8 gap-6"
                    >
                        {/* Certified Partner Badge */}
                        <div className="bg-white text-black px-4 py-1.5 rounded-sm font-bold text-sm flex items-center gap-2">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#146EF5]" xmlns="http://www.w3.org/2000/svg"><path d="M5.33333 0L0 12H5.33333L0 24L24 0H5.33333Z" /></svg>
                            {t('hero.badge')}
                        </div>

                        {/* Trust Signals */}
                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-white">
                            <span className="text-sm md:text-base font-medium text-gray-400">{t('hero.trustedBy')}</span>
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-brand-black" />
                                ))}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm md:text-base font-medium">{t('hero.founders')}</span>
                                <div className="flex text-brand-orange">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <svg key={i} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
                        {t('hero.headline')}
                    </h1>
                    <p className="max-w-xl mx-auto text-lg text-text-gray mb-10 leading-relaxed">
                        {t('hero.subheadline')}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                        <motion.a
                            href="#contact"
                            className="relative px-8 py-3.5 rounded bg-brand-orange text-white font-semibold flex items-center gap-2 overflow-hidden group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {/* Shimmer Effect */}
                            <motion.div
                                className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
                                initial={{ x: "-150%" }}
                                animate={{ x: "150%" }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                            />
                            {t('hero.cta')} <ArrowRight size={18} />
                        </motion.a>

                        <motion.a
                            href="#portfolio"
                            className="px-8 py-3.5 rounded bg-white/5 border border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {t('hero.secondaryCta')}
                        </motion.a>
                    </div>

                    {/* Delivery Time Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium backdrop-blur-sm mb-16"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
                        </span>
                        {t('hero.deliveryTime')}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
