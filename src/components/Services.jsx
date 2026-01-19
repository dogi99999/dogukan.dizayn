import React from 'react';
import { motion } from 'framer-motion';
import { Code, Monitor, Rocket, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
    const { t } = useLanguage();

    const servicesData = t('services', { returnObjects: true });
    const services = Array.isArray(servicesData) ? servicesData : [];

    // Icons corresponding to the order of services in LanguageContext
    const icons = [
        <Monitor size={24} />,
        <Code size={24} />,
        <Rocket size={24} />,
        <Layers size={24} />
    ];

    return (
        <section id="services" className="py-24 bg-brand-black w-full">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        {t('nav.services')}
                    </h2>
                    <div className="w-20 h-1 bg-brand-orange"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="p-8 bg-brand-gray bg-opacity-50 border border-white/5 rounded-lg hover:border-brand-orange/50 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-brand-black border border-white/10 flex items-center justify-center text-white mb-6 group-hover:text-brand-orange group-hover:border-brand-orange/30 transition-all">
                                {icons[index] || <Monitor size={24} />}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-brand-orange transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-text-gray text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
