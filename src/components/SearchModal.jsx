import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Code, Monitor, Smartphone, Megaphone, Server, Mail, Globe, Share2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ProjectDetailModal from './ProjectDetailModal';

const SearchModal = ({ onClose }) => {
    const { t } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState({ projects: [], services: [] });
    const [selectedProject, setSelectedProject] = useState(null);
    const inputRef = React.useRef(null);

    // Delayed focus to avoid browser-native pop-ups appearing too early
    useEffect(() => {
        const timer = setTimeout(() => {
            if (inputRef.current) inputRef.current.focus();
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setSelectedProject(null);
        setSearchQuery('');
        onClose();
    };

    // Get Portfolio Items
    const portfolioItems = t('portfolio.items', { returnObjects: true }) || [];

    // Construct dynamic Service Items (matching ServiceCategories.jsx structure)
    const serviceData = t('serviceCategories.items', { returnObjects: true }) || {};
    const categoryIds = ['software', 'design', 'marketing', 'seo', 'social'];

    const getIcon = (categoryId, index) => {
        const size = 16;
        if (categoryId === 'software') {
            const icons = [<Code size={size} />, <Smartphone size={size} />, <Globe size={size} />, <Server size={size} />, <Code size={size} />, <Smartphone size={size} />, <Server size={size} />, <Globe size={size} />, <Code size={size} />];
            return icons[index % icons.length];
        }
        if (categoryId === 'design') {
            const icons = [<Monitor size={size} />, <Monitor size={size} />, <Globe size={size} />, <Smartphone size={size} />, <Monitor size={size} />, <Globe size={size} />];
            return icons[index % icons.length];
        }
        if (categoryId === 'marketing') {
            const icons = [<Megaphone size={size} />, <Search size={size} />, <Share2 size={size} />, <Mail size={size} />, <Monitor size={size} />];
            return icons[index % icons.length];
        }
        if (categoryId === 'seo') {
            const icons = [<Search size={size} />, <Code size={size} />, <Globe size={size} />, <Monitor size={size} />, <Share2 size={size} />];
            return icons[index % icons.length];
        }
        if (categoryId === 'social') {
            const icons = [<Share2 size={size} />, <Monitor size={size} />, <Mail size={size} />, <Megaphone size={size} />, <Search size={size} />];
            return icons[index % icons.length];
        }
        return <Code size={size} />;
    };

    const allServices = categoryIds.flatMap(id => {
        const category = serviceData[id];
        if (!category || !category.list) return [];
        return category.list.map((item, index) => ({
            name: item.name,
            icon: getIcon(id, index)
        }));
    });

    // Clear results when searchQuery is empty
    useEffect(() => {
        if (!searchQuery.trim()) {
            setResults({ projects: [], services: [] });
            return;
        }

        const query = searchQuery.toLowerCase();
        const filteredProjects = portfolioItems.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );

        const filteredServices = allServices.filter(item =>
            item.name.toLowerCase().includes(query)
        );

        setResults({ projects: filteredProjects, services: filteredServices });
    }, [searchQuery, t]);

    // Cleanup state on unmount
    useEffect(() => {
        return () => {
            setSearchQuery('');
            setSelectedProject(null);
            setResults({ projects: [], services: [] });
        };
    }, []);

    // Prevent scrolling when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    // Close modal on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') handleClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [handleClose]);

    return (
        /* Search Modal Overlay Wrapper */
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 pointer-events-none"
        >
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto"
            />

            <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto relative z-10"
            >
                {/* Search Input */}
                <div className="flex items-center px-4 py-4 border-b border-white/10">
                    <Search className="text-gray-400 w-5 h-5 mr-3" />
                    <input
                        ref={inputRef}
                        id="global-search-input-field"
                        type="text"
                        placeholder={t('search.placeholder') || "Search projects or services..."}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoComplete="off"
                        spellCheck="false"
                        autoCorrect="off"
                        className="bg-transparent border-none outline-none text-white w-full text-lg placeholder-gray-500"
                    />
                    <button onClick={handleClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                        <X className="text-gray-400 w-5 h-5" />
                    </button>
                </div>

                {/* Results Area */}
                <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">

                    {/* No results state */}
                    {searchQuery && results.projects.length === 0 && results.services.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                            {t('search.noResults') || "No results found."}
                        </div>
                    )}

                    {/* Projects Results */}
                    {results.projects.length > 0 && (
                        <div className="p-4">
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                                {t('search.projects') || "Projects"}
                            </h3>
                            <div className="space-y-2">
                                {results.projects.map(project => (
                                    <div
                                        key={project.id}
                                        onClick={() => setSelectedProject(project)}
                                        className="flex items-center gap-4 p-2 rounded-lg hover:bg-white/5 cursor-pointer group transition-colors"
                                    >
                                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-white font-medium group-hover:text-brand-orange transition-colors">
                                                {project.title}
                                            </h4>
                                            <p className="text-sm text-gray-500">{project.category}</p>
                                        </div>
                                        <ArrowUpRight className="text-gray-600 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Services Results */}
                    {results.services.length > 0 && (
                        <div className="p-4 border-t border-white/5">
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                                {t('search.services') || "Services"}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {results.services.map((service, idx) => (
                                    <a
                                        key={idx}
                                        href={`https://wa.me/905549118532?text=${encodeURIComponent(t('serviceCategories.whatsappInterest') + service.name)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group"
                                    >
                                        <span className="text-gray-400 group-hover:text-brand-orange transition-colors">
                                            {service.icon}
                                        </span>
                                        <span className="text-gray-300 group-hover:text-white transition-colors text-sm font-medium">
                                            {service.name}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Project Detail Modal Wrapper */}
            <AnimatePresence mode="wait">
                {selectedProject && (
                    <ProjectDetailModal
                        key={`search-detail-${selectedProject.id}`}
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default SearchModal;
