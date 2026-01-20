import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import ProjectDetailModal from './ProjectDetailModal';
import ContactModal from './ContactModal';
import { X, ArrowRight } from 'lucide-react';

const Portfolio = () => {
    const { t, language } = useLanguage();
    const portfolioItems = t('portfolio.items', { returnObjects: true }) || [];

    // Create an infinite array of items for the marquee
    const marqueeItems = [...portfolioItems, ...portfolioItems];


    const [selectedProjectId, setSelectedProjectId] = useState(null);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const selectedProject = portfolioItems.find(p => p.id === selectedProjectId);

    return (
        <section id="portfolio" className="py-24 bg-black overflow-hidden relative">

            {/* Top Decorative Visual - High-end animated indicator */}
            <div className="flex flex-col items-center mb-16 relative z-10 pointer-events-none">
                {/* Pulsing Dot */}
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 mb-4"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
                    </span>
                    <span className={`text-[10px] text-white/40 font-medium ${language === 'ar' ? '' : 'uppercase tracking-[0.3em]'}`}>
                        {t('portfolio.casesLabel')}
                    </span>
                </motion.div>

                {/* Animated Drawing Arrow */}
                <motion.svg
                    width="80"
                    height="100"
                    viewBox="0 0 60 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="text-brand-orange"
                >
                    <motion.path
                        d="M30 0 C 30 0, 55 10, 45 40 C 35 70, 5 60, 15 40 C 25 20, 45 30, 30 90"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                    />
                    <motion.path
                        d="M22 82 L30 90 L38 82"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.2, duration: 0.5 }}
                    />
                </motion.svg>
            </div>

            {/* Infinite Marquee Carousel */}
            <div className="relative w-full">
                {/* Gradient Masks for Fade Out Effect */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

                <motion.div
                    className="flex gap-6 w-max px-8"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 60,
                        ease: "linear",
                        repeat: Infinity,
                        repeatType: "loop"
                    }}
                >
                    {marqueeItems.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            onClick={() => setSelectedProjectId(item.id)}
                            className="bg-neutral-900 rounded-xl overflow-hidden cursor-pointer group relative flex-shrink-0
                                       w-[300px] md:w-[500px] h-[200px] md:h-[320px] border border-white/5 transition-all duration-300"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                            />

                            {/* Detailed overlay only on hover to keep the 'clean' look of the reference image */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="bg-white/10 backdrop-blur-md text-white px-6 py-2 rounded-full border border-white/20 font-medium">
                                    {t('portfolio.viewCase')}
                                </span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom Content Area - Typography matching reference */}
            <div className="max-w-4xl mx-auto text-center mt-20 px-6">
                <h2 className="text-3xl md:text-5xl font-medium text-white mb-6 leading-tight">
                    {t('portfolio.promiseTitle')}
                </h2>
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                    {t('portfolio.promiseDesc')}
                </p>
            </div>

            {/* Project Details Modal - Preserved functionality */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectDetailModal
                        project={selectedProject}
                        onClose={() => setSelectedProjectId(null)}
                        onStartProject={() => setIsContactModalOpen(true)}
                    />
                )}
            </AnimatePresence>

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />
        </section>
    );
};

export default Portfolio;
