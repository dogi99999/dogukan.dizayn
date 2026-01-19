import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Monitor, Smartphone, Megaphone, Search, Share2, Globe, Server, Mail, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ServiceCategories = () => {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState('software');
    const [selectedService, setSelectedService] = useState(null);

    // Get categories from translation
    const serviceData = t('serviceCategories.items', { returnObjects: true }) || {};

    const categoryIds = ['software', 'design', 'marketing', 'seo', 'social'];

    const categories = categoryIds.map(id => ({
        id: id,
        label: serviceData[id]?.label || id,
        items: serviceData[id]?.list || []
    }));

    const activeCategory = categories.find(c => c.id === activeTab);

    // Icon mapping function
    const getIcon = (category, index) => {
        const size = 16;
        if (category === 'software') {
            const icons = [<Code size={size} />, <Smartphone size={size} />, <Globe size={size} />, <Server size={size} />, <Code size={size} />, <Smartphone size={size} />, <Server size={size} />, <Globe size={size} />, <Code size={size} />];
            return icons[index % icons.length];
        }
        if (category === 'design') {
            const icons = [<Monitor size={size} />, <Monitor size={size} />, <Globe size={size} />, <Smartphone size={size} />, <Monitor size={size} />, <Globe size={size} />];
            return icons[index % icons.length];
        }
        if (category === 'marketing') {
            const icons = [<Megaphone size={size} />, <Search size={size} />, <Share2 size={size} />, <Mail size={size} />, <Monitor size={size} />];
            return icons[index % icons.length];
        }
        if (category === 'seo') {
            const icons = [<Search size={size} />, <Code size={size} />, <Globe size={size} />, <Monitor size={size} />, <Share2 size={size} />];
            return icons[index % icons.length];
        }
        if (category === 'social') {
            const icons = [<Share2 size={size} />, <Monitor size={size} />, <Mail size={size} />, <Megaphone size={size} />, <Search size={size} />];
            return icons[index % icons.length];
        }
        return <Code size={size} />;
    };

    return (
        <section id="services" className="py-24 bg-gradient-to-b from-brand-black to-[#0a1025] relative overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl md:text-4xl font-bold text-white mb-12 tracking-widest uppercase"
                >
                    {t('serviceCategories.title')}
                </motion.h2>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-10 mb-16 border-b border-white/10 pb-4">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`text-sm md:text-base font-semibold pb-4 transition-all relative ${activeTab === cat.id ? 'text-brand-orange' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {cat.label}
                            {activeTab === cat.id && (
                                <motion.div
                                    layoutId="activeTabUnderline"
                                    className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-orange"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Pills Grid */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-6xl mx-auto"
                >
                    {activeCategory?.items.map((item, index) => (
                        <motion.button
                            key={index}
                            onClick={() => setSelectedService(item)}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.03 }}
                            className="flex items-center gap-3 px-4 py-2 md:px-6 md:py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm md:text-base font-medium hover:bg-white/10 hover:border-brand-orange/50 transition-all group"
                        >
                            <span className="text-brand-orange group-hover:scale-110 transition-transform">{getIcon(activeTab, index)}</span>
                            {item.name}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Service Detail Modal */}
                <AnimatePresence>
                    {selectedService && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedService(null)}
                                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                className="relative w-full max-w-lg bg-[#0d1530] border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl overflow-hidden"
                            >
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 blur-3xl -mr-16 -mt-16" />
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 blur-3xl -ml-16 -mb-16" />

                                <div className="relative">
                                    <button
                                        onClick={() => setSelectedService(null)}
                                        className="absolute -top-2 -right-2 p-2 text-white/40 hover:text-white transition-colors"
                                    >
                                        <X size={20} />
                                    </button>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 rounded-xl bg-brand-orange/10 text-brand-orange">
                                            {getIcon(activeTab, activeCategory?.items.indexOf(selectedService))}
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-brand-orange/60 font-bold mb-1">
                                                {activeCategory?.label}
                                            </p>
                                            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                                                {selectedService.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <p className="text-gray-400 leading-relaxed">
                                            {selectedService.desc}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <a
                                            href={`https://wa.me/905549118532?text=${encodeURIComponent(t('serviceCategories.whatsappInterest') + selectedService.name)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-brand-orange text-white font-bold rounded-xl hover:bg-opacity-90 transition-all group"
                                        >
                                            {t('serviceCategories.cta')}
                                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </a>
                                        <button
                                            onClick={() => setSelectedService(null)}
                                            className="w-full py-3 text-gray-500 hover:text-white text-sm font-medium transition-colors"
                                        >
                                            {language === 'tr' ? 'Kapat' : (language === 'ar' ? 'إغلاق' : 'Close')}
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-12"
                >
                    <motion.a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white text-lg font-bold rounded hover:bg-opacity-90 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {t('serviceCategories.cta')}
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceCategories;
