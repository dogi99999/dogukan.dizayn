import React from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, Hourglass, ShieldAlert } from 'lucide-react'; // Updated Icons
import { useLanguage } from '../context/LanguageContext';

const ProblemSolution = () => {
    const { t } = useLanguage();

    return (
        <section className="py-24 bg-brand-black w-full relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                        {t('problemSolution.titlePart1')} <br />
                        <span className="text-brand-orange">{t('problemSolution.titlePart2')}</span>
                    </h2>
                    <p className="text-text-gray text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                        {t('problemSolution.subtitle')}
                    </p>
                </motion.div>

                {/* Problem Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    {/* Arrows for Desktop */}
                    <div className="hidden md:block absolute top-[100px] left-[26%] w-[15%] text-brand-orange/50 transform rotate-12">
                        <svg viewBox="0 0 100 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="none" className="w-full h-full">
                            <path d="M0 10 Q 50 20 100 10 m -10 -5 l 10 5 l -10 5" />
                        </svg>
                    </div>
                    <div className="hidden md:block absolute top-[100px] right-[26%] w-[15%] text-brand-orange/50 transform -rotate-12 scale-x-[-1]">
                        <svg viewBox="0 0 100 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="none" className="w-full h-full">
                            <path d="M0 10 Q 50 20 100 10 m -10 -5 l 10 5 l -10 5" />
                        </svg>
                    </div>

                    {/* Step 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-center group"
                    >
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-300">
                            <Fingerprint size={40} className="text-black group-hover:text-brand-orange transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">{t('problemSolution.step1Title')}</h3>
                        <p className="text-text-gray text-sm leading-relaxed max-w-xs">
                            {t('problemSolution.step1Desc')}
                        </p>
                    </motion.div>

                    {/* Step 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col items-center group"
                    >
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-300">
                            <Hourglass size={40} className="text-black group-hover:text-brand-orange transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">{t('problemSolution.step2Title')}</h3>
                        <p className="text-text-gray text-sm leading-relaxed max-w-xs">
                            {t('problemSolution.step2Desc')}
                        </p>
                    </motion.div>

                    {/* Step 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col items-center group"
                    >
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-300">
                            <ShieldAlert size={40} className="text-black group-hover:text-brand-orange transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">{t('problemSolution.step3Title')}</h3>
                        <p className="text-text-gray text-sm leading-relaxed max-w-xs">
                            {t('problemSolution.step3Desc')}
                        </p>
                    </motion.div>
                </div>

                {/* Conclusion */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="mt-20"
                >
                    <p className="text-xl md:text-2xl font-medium text-white max-w-4xl mx-auto mb-10">
                        {t('problemSolution.closing')}
                    </p>

                    <motion.a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white text-lg font-bold rounded hover:bg-opacity-90 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {t('problemSolution.cta')}
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSolution;
