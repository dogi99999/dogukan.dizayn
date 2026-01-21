import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FeaturesSection = () => {
    const { t } = useLanguage();
    const [showModal, setShowModal] = useState(false);

    // Common Quote Modal
    const QuoteModal = () => {
        const [copied, setCopied] = useState(false);
        const [isMobile, setIsMobile] = useState(false);

        useEffect(() => {
            const checkMobile = () => {
                setIsMobile(window.innerWidth < 768);
            };

            checkMobile();
            window.addEventListener('resize', checkMobile);

            return () => window.removeEventListener('resize', checkMobile);
        }, []);

        const handleEmailClick = (e) => {
            if (!isMobile) {
                e.preventDefault();
                navigator.clipboard.writeText('info@dogukandizayn.com');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            }
        };

        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                onClick={() => setShowModal(false)}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-8 max-w-md w-full relative"
                >
                    <button
                        onClick={() => setShowModal(false)}
                        className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <h3 className="text-2xl font-bold text-white mb-2">{t('features.modal.title')}</h3>
                    <p className="text-text-gray mb-8">{t('features.modal.subtitle')}</p>

                    <div className="flex flex-col gap-4">
                        <a
                            href={isMobile ? `mailto:info@dogukandizayn.com?subject=${encodeURIComponent(t('emailTemplate.subject'))}&body=${encodeURIComponent(t('emailTemplate.body'))}` : undefined}
                            onClick={handleEmailClick}
                            className={`flex items-center justify-center gap-3 w-full py-4 rounded-lg font-bold transition-all cursor-pointer ${copied
                                ? 'bg-green-500 text-white hover:bg-green-600'
                                : 'bg-white text-black hover:bg-gray-200'
                                }`}
                        >
                            {copied ? <Check size={20} /> : <Mail size={20} />}
                            {isMobile
                                ? t('features.modal.email')
                                : (copied ? t('features.modal.emailCopied') : t('features.modal.emailCopy'))
                            }
                        </a>
                        <a
                            href={`https://wa.me/905549118532?text=${encodeURIComponent(t('whatsappMessage'))}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 w-full py-4 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] transition-colors"
                        >
                            <MessageCircle size={20} />
                            {t('features.modal.whatsapp')}
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        );
    };

    // Helper to bold the promise text before the first colon
    const formatPromise = (text) => {
        if (!text) return null;
        const parts = text.split(':');
        if (parts.length > 1) {
            return (
                <>
                    <strong className="text-white">{parts[0]}:</strong>{parts.slice(1).join(':')}
                </>
            );
        }
        return text;
    };

    return (
        <section className="py-24 bg-brand-black w-full relative" id="features">
            <AnimatePresence>
                {showModal && <QuoteModal />}
            </AnimatePresence>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        {t('features.title')}: <span className="text-brand-orange">{t('features.subtitle')}</span>
                    </h2>
                    <p className="text-text-gray text-lg">
                        {t('features.desc')}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Card 1: Accelerate */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-8 md:p-10 flex flex-col h-full hover:border-brand-orange/30 transition-colors"
                    >
                        <h3 className="text-2xl font-bold text-white mb-4">{t('features.plan1.title')}</h3>
                        <p className="text-text-gray mb-8 leading-relaxed">
                            {t('features.plan1.desc')}
                        </p>

                        <div className="space-y-4 mb-10 flex-grow">
                            {(t('features.plan1.items', { returnObjects: true }) || []).map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="mt-1 w-5 h-5 rounded-full border border-white/30 flex items-center justify-center flex-shrink-0">
                                        <Check size={12} className="text-white" />
                                    </div>
                                    <span className="text-sm md:text-base text-gray-300">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/10 pt-6 pb-8">
                            <p className="text-sm text-gray-400">
                                {formatPromise(t('features.plan1.promise'))}
                            </p>
                        </div>

                        <button
                            onClick={() => setShowModal(true)}
                            className="w-full py-4 rounded bg-brand-orange text-white font-bold hover:bg-brand-orange/90 transition-all text-center"
                        >
                            {t('features.plan1.cta')}
                        </button>
                    </motion.div>

                    {/* Card 2: Scale */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-8 md:p-10 flex flex-col h-full hover:border-brand-orange/30 transition-colors"
                    >
                        <h3 className="text-2xl font-bold text-white mb-4">{t('features.plan2.title')}</h3>
                        <p className="text-text-gray mb-8 leading-relaxed">
                            {t('features.plan2.desc')}
                        </p>

                        <div className="space-y-4 mb-10 flex-grow">
                            {(t('features.plan2.items', { returnObjects: true }) || []).map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="mt-1 w-5 h-5 rounded-full border border-white/30 flex items-center justify-center flex-shrink-0">
                                        <Check size={12} className="text-white" />
                                    </div>
                                    <span className="text-sm md:text-base text-gray-300">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/10 pt-6 pb-8">
                            <p className="text-sm text-gray-400">
                                {formatPromise(t('features.plan2.promise'))}
                            </p>
                        </div>

                        <button
                            onClick={() => setShowModal(true)}
                            className="w-full py-4 rounded bg-transparent border border-white/20 text-white font-bold hover:bg-white/5 transition-all text-center"
                        >
                            {t('features.plan2.cta')}
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
