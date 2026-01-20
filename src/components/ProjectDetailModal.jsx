import React from 'react';
import { motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProjectDetailModal = ({ project, onClose, onStartProject }) => {
    const { t, language } = useLanguage();

    if (!project) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#111] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 relative z-10 custom-scrollbar"
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-20"
                >
                    <X className="w-6 h-6 text-white" />
                </button>

                <div className="relative h-[300px] md:h-[400px] w-full">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8">
                        <span className="text-brand-orange font-medium mb-2 block">{project.category}</span>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.title}</h3>
                    </div>
                </div>

                <div className="p-8 grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h4 className="text-lg font-medium text-white mb-3">
                                {t('portfolio.overview')}
                            </h4>
                            <p className="text-gray-400 leading-relaxed">{project.overview}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                    {t('portfolio.problem')}
                                </h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{project.problem}</p>
                            </div>
                            <div>
                                <h4 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    {t('portfolio.solution')}
                                </h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{project.solution}</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                            <h4 className="text-white font-medium mb-4">{t('portfolio.implementation')}</h4>
                            <ul className="space-y-3">
                                {project.implementation.map((item, i) => (
                                    <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                                        <span className="text-brand-orange mt-1">▹</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <button
                            onClick={() => {
                                onClose();
                                if (onStartProject) onStartProject();
                            }}
                            className="w-full bg-brand-orange text-white py-4 rounded-xl font-medium hover:bg-brand-orange/90 transition-colors flex items-center justify-center gap-2"
                        >
                            {t('portfolio.cta')}
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ProjectDetailModal;
