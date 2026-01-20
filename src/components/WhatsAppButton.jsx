import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const WhatsAppButton = () => {
    const { t } = useLanguage();
    const [showTooltip, setShowTooltip] = useState(false);

    useEffect(() => {
        // Show tooltip automatically after 3 seconds to encourage click
        const timer = setTimeout(() => {
            // Don't show if any modal is open
            if (document.body.style.overflow !== 'hidden') {
                setShowTooltip(true);
            }
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 flex-row-reverse">
            {/* Button */}
            <motion.a
                href={`https://wa.me/905549118532?text=${encodeURIComponent(t('whatsappMessage'))}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onHoverStart={() => setShowTooltip(true)}
                className="flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:shadow-[#25D366]/40 hover:shadow-xl transition-shadow cursor-pointer group relative"
            >
                {/* Pulse Effect */}
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping group-hover:animate-none"></span>

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="relative z-10"
                >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
            </motion.a>

            {/* Tooltip / Pop-up Bubble */}
            <AnimatePresence>
                {showTooltip && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="bg-white text-black px-4 py-3 rounded-xl shadow-lg font-medium text-sm relative mr-2 whitespace-nowrap flex items-center gap-2"
                    >
                        <span>
                            {t('whatsappButton.popup').replace('🔥', '')}
                        </span>
                        <motion.span
                            animate={{
                                scale: [1, 1.25, 1],
                                rotate: [-5, 5, -5],
                                filter: [
                                    'drop-shadow(0 0 2px #ff8d00)',
                                    'drop-shadow(0 0 12px #ff4500)',
                                    'drop-shadow(0 0 2px #ff8d00)'
                                ]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.6,
                                ease: "easeInOut"
                            }}
                            className="inline-block origin-bottom text-lg"
                        >
                            🔥
                        </motion.span>
                        {/* Triangle pointer */}
                        <div className="absolute top-1/2 -right-1.5 w-3 h-3 bg-white transform rotate-45 -translate-y-1/2 rounded-sm"></div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default WhatsAppButton;
