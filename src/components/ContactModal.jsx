import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, MessageCircle, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ContactModal = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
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

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-[#1A1A1A] border border-white/10 rounded-2xl w-full max-w-sm relative overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Glow Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-brand-orange to-transparent"></div>

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <div className="p-8 text-center">
                        <h2 className="text-2xl font-bold text-white mb-6">
                            {t('contactModal.title')}
                        </h2>

                        <div className="space-y-4">
                            <a
                                href={`https://wa.me/905549118532?text=${encodeURIComponent(t('whatsappMessage'))}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white font-bold py-4 rounded-lg hover:bg-opacity-90 transition-all active:scale-95"
                            >
                                <MessageCircle size={20} />
                                {t('contactModal.whatsapp')}
                            </a>

                            <div className="relative flex py-2 items-center">
                                <div className="flex-grow border-t border-white/10"></div>
                                <span className="flex-shrink-0 mx-4 text-gray-500 text-xs">
                                    {t('contactModal.or')}
                                </span>
                                <div className="flex-grow border-t border-white/10"></div>
                            </div>

                            <a
                                href={isMobile ? `mailto:info@dogukandizayn.com?subject=${encodeURIComponent(t('emailTemplate.subject'))}&body=${encodeURIComponent(t('emailTemplate.body'))}` : undefined}
                                onClick={handleEmailClick}
                                className={`flex items-center justify-center gap-3 w-full font-bold py-4 rounded-lg transition-all active:scale-95 cursor-pointer ${copied
                                        ? 'bg-green-500 text-white hover:bg-green-600'
                                        : 'bg-white text-black hover:bg-gray-200'
                                    }`}
                            >
                                {copied ? <Check size={20} /> : <Mail size={20} />}
                                {isMobile
                                    ? t('contactModal.email')
                                    : (copied ? t('contactModal.emailCopied') : t('contactModal.emailCopy'))
                                }
                            </a>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ContactModal;
