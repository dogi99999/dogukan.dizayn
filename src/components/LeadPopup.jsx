import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LeadPopup = () => {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        company: '',
        service: 'Web Development' // Default option
    });

    useEffect(() => {
        // Check if user has already seen the popup in this session
        const hasSeenPopup = sessionStorage.getItem('hasSeenLeadPopup');

        if (!hasSeenPopup) {
            const timer = setTimeout(() => {
                // Final check: Don't show if any modal is open
                const isModalOpen = document.body.style.overflow === 'hidden';

                if (!isModalOpen) {
                    setIsOpen(true);
                    sessionStorage.setItem('hasSeenLeadPopup', 'true');
                } else {
                    // Try once more in 15 seconds if a modal was open
                    const retryTimer = setTimeout(() => {
                        if (document.body.style.overflow !== 'hidden') {
                            setIsOpen(true);
                            sessionStorage.setItem('hasSeenLeadPopup', 'true');
                        }
                    }, 15000);
                    return () => clearTimeout(retryTimer);
                }
            }, 12000); // 12 second delay

            return () => clearTimeout(timer);
        }
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Construct professional mailto link
        const subject = `${t('leadPopup.emailSubject')}${formData.company || 'Bireysel'} | ${formData.name}`;
        const body = `${t('leadPopup.emailBody')}${formData.name}%0D%0A${t('leadPopup.emailPhone')}${formData.phone}%0D%0A${t('leadPopup.emailCompany')}${formData.company || 'N/A'}%0D%0A${t('leadPopup.emailService')}${formData.service}`;

        window.location.href = `mailto:info@dogukandizayn.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-[#1A1A1A] border border-white/10 rounded-2xl w-full max-w-md relative overflow-hidden shadow-2xl"
                    >
                        {/* Glow Effect */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-brand-orange to-transparent"></div>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="p-8">
                            <h2 className="text-2xl font-bold text-white mb-2">{t('leadPopup.title')}</h2>
                            <p className="text-text-gray mb-6 text-sm">{t('leadPopup.subtitle')}</p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">{t('leadPopup.name')}</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors"
                                        placeholder={t('leadPopup.placeholderName')}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">{t('leadPopup.phone')}</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors"
                                        placeholder={t('leadPopup.placeholderPhone')}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">{t('leadPopup.company')} <span className="text-gray-600 normal-case">{t('leadPopup.optional')}</span></label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors"
                                        placeholder={t('leadPopup.placeholderCompany')}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wide">{t('leadPopup.service')}</label>
                                    <div className="relative">
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors appearance-none cursor-pointer"
                                        >
                                            <option value="Web Development">{t('leadPopup.services.web')}</option>
                                            <option value="UI/UX Design">{t('leadPopup.services.design')}</option>
                                            <option value="E-commerce Solutions">{t('leadPopup.services.ecommerce')}</option>
                                            <option value="Brand Strategy">{t('leadPopup.services.brand')}</option>
                                            <option value="SEO & Growth">{t('leadPopup.services.seo')}</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-brand-orange text-white font-bold py-4 rounded-lg mt-2 hover:bg-opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <Send size={18} />
                                    {t('leadPopup.cta')}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LeadPopup;
