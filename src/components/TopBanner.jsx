import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const TopBanner = () => {
    const { t } = useLanguage();

    return (
        <AnimatePresence>
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-brand-orange text-white overflow-hidden relative z-[60]"
            >
                <div className="relative flex items-center h-10 overflow-hidden">
                    <motion.div
                        animate={{ x: [0, -1000] }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 20,
                                ease: "linear",
                            },
                        }}
                        className="whitespace-nowrap flex gap-20 py-2 text-xs md:text-sm font-medium tracking-wide"
                    >
                        {/* Repeat the text multiple times for seamless looping */}
                        {[...Array(10)].map((_, i) => (
                            <span key={i}>{t('banner')}</span>
                        ))}
                    </motion.div>

                    {/* Fades on the edges */}
                    <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-brand-orange to-transparent z-10"></div>
                    <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-brand-orange to-transparent z-10"></div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default TopBanner;
