import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ContactModal from './ContactModal';
import SearchModal from './SearchModal';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Menu, X, Search, Linkedin, Instagram } from 'lucide-react';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('hero');
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { language, setLanguage, t } = useLanguage();

    const languages = [
        { code: 'tr', label: 'TR', name: 'Türkçe' },
        { code: 'en', label: 'EN', name: 'English' },
        { code: 'ar', label: 'AR', name: 'العربية' },
        { code: 'de', label: 'DE', name: 'Deutsch' },
        { code: 'it', label: 'IT', name: 'Italiano' },
        { code: 'es', label: 'ES', name: 'Español' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'problems', 'portfolio', 'services', 'plans', 'faq', 'founder', 'contact'];
            const scrollPosition = window.scrollY + 100; // Offset

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetHeight = element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: t('nav.problems'), href: '#problems', id: 'problems' },
        { name: t('nav.portfolio'), href: '#portfolio', id: 'portfolio' },
        { name: t('nav.services'), href: '#services', id: 'services' },
        { name: t('nav.plans'), href: '#plans', id: 'plans' },
        { name: t('nav.faq'), href: '#faq', id: 'faq' },
        { name: t('nav.founder'), href: '#founder', id: 'founder' },
        { name: t('nav.contact'), href: '#contact', id: 'contact' },
    ];

    const Logo = ({ className = "" }) => (
        <a href="#hero" onClick={() => setIsMobileMenuOpen(false)} className={`flex flex-col group ${className}`}>
            <div className="text-xl font-bold tracking-tight relative flex items-center">
                <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="text-white"
                >
                    Doğukan<span className="text-brand-orange">.</span>dizayn
                </motion.span>
            </div>
            <span className="text-[10px] font-semibold text-brand-orange uppercase tracking-[0.15em] mt-1 leading-none relative">
                {t('hero.agencyTitle')}
            </span>
        </a>
    );

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="sticky top-0 left-0 w-full z-50 glass-nav"
                style={{ top: 0 }} // Enforce sticky top position
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative gap-4">
                    {/* Animated Logo */}
                    <div className="z-10 relative flex-shrink-0">
                        <Logo />
                    </div>

                    {/* Links - Centered in remaining space */}
                    <div className="hidden lg:flex items-center justify-center flex-grow">
                        <div className="flex space-x-1 items-center bg-white/5 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/10">
                            {navLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className={`text-xs lg:text-sm font-medium px-3 py-2 rounded-full transition-all duration-300 whitespace-nowrap ${activeSection === link.id
                                        ? 'bg-white text-black shadow-lg shadow-white/10'
                                        : 'text-text-gray hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 md:space-x-4 z-10 relative flex-shrink-0">
                        {/* Social Buttons (Hidden on mobile) */}
                        <div className="hidden md:flex items-center gap-2">
                            <a
                                href="https://www.linkedin.com/in/do%C4%9Fukan-i%C5%9F%C3%A7i-300678221/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 hover:border-brand-orange/60 hover:text-brand-orange rounded-full transition-all text-white/80"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="https://www.instagram.com/dogukan_isci/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 hover:border-brand-orange/60 hover:text-brand-orange rounded-full transition-all text-white/80"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                        </div>

                        {/* Search Button (Visible on all screens) */}
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="flex items-center justify-center p-2.5 bg-white/5 border border-brand-orange/30 hover:border-brand-orange/60 rounded-full transition-all group shadow-[0_0_10px_rgba(255,107,0,0.1)] hover:shadow-[0_0_15px_rgba(255,107,0,0.2)]"
                            aria-label="Search"
                        >
                            <Search size={20} className="text-brand-orange group-hover:scale-110 transition-transform" />
                        </button>

                        {/* Language Selector */}
                        <div className="relative hidden md:block">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center space-x-1 text-sm font-medium text-white/80 hover:text-white transition-colors"
                            >
                                <Globe size={18} />
                                <span className="uppercase">{language}</span>
                            </button>

                            <AnimatePresence>
                                {isLangMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 top-full mt-2 w-32 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-xl overflow-hidden"
                                    >
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => {
                                                    setLanguage(lang.code);
                                                    setIsLangMenuOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors ${language === lang.code ? 'text-brand-orange' : 'text-text-gray'}`}
                                            >
                                                {lang.name}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* CTA Button */}
                        <button
                            onClick={() => setIsContactModalOpen(true)}
                            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-transparent border border-white/20 rounded hover:bg-white/5 transition-all active:scale-95"
                        >
                            {t('nav.talkToUs')}
                        </button>

                        {/* Mobile Menu Icon */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="text-white hover:text-brand-orange transition-colors p-2"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay - Outside nav to avoid stacking context issues */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[9998] bg-brand-black md:hidden flex flex-col"
                    >
                        {/* Mobile Header: Search & Close Button */}
                        <div className="absolute top-6 left-6 right-6 flex items-center gap-3">
                            <button
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsSearchOpen(true);
                                }}
                                className="flex-grow flex items-center bg-white/5 rounded-lg border border-white/10 px-4 py-3 text-gray-400 group"
                            >
                                <Search className="w-5 h-5 mr-3 group-hover:text-white transition-colors" />
                                <span className="text-sm font-medium group-hover:text-white transition-colors text-left truncate">
                                    {t('search.placeholder') || "Search..."}
                                </span>
                            </button>

                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 text-white hover:text-brand-orange transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex flex-col h-full bg-brand-black px-6 pt-24 pb-8 overflow-y-auto">
                            {/* Mobile Nav Links */}
                            <div className="flex flex-col space-y-6 mb-12">
                                {navLinks.map((link, index) => (
                                    <motion.a
                                        key={link.id}
                                        href={link.href}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`text-3xl font-bold tracking-tight transition-colors ${activeSection === link.id ? 'text-brand-orange' : 'text-white'}`}
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>

                            <div className="mt-auto space-y-8">
                                {/* Mobile Socials */}
                                <div>
                                    <p className="text-text-gray text-sm font-medium uppercase tracking-wider mb-4">{t('mobileMenu.followUs')}</p>
                                    <div className="flex items-center gap-4">
                                        <a
                                            href="https://www.linkedin.com/in/do%C4%9Fukan-i%C5%9F%C3%A7i-300678221/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 hover:border-brand-orange/60 hover:text-brand-orange rounded-lg transition-all text-white/80"
                                            aria-label="LinkedIn"
                                        >
                                            <Linkedin size={24} />
                                        </a>
                                        <a
                                            href="https://www.instagram.com/dogukan_isci/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 hover:border-brand-orange/60 hover:text-brand-orange rounded-lg transition-all text-white/80"
                                            aria-label="Instagram"
                                        >
                                            <Instagram size={24} />
                                        </a>
                                    </div>
                                </div>

                                {/* Mobile Language Selector */}
                                <div>
                                    <p className="text-text-gray text-sm font-medium uppercase tracking-wider mb-4">{t('mobileMenu.languageSelector')}</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => {
                                                    setLanguage(lang.code);
                                                    setIsMobileMenuOpen(false);
                                                }}
                                                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${language === lang.code
                                                    ? 'bg-brand-orange border-brand-orange text-white'
                                                    : 'bg-white/5 border-white/10 text-text-gray'}`}
                                            >
                                                {lang.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Mobile CTA */}
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setIsContactModalOpen(true);
                                    }}
                                    className="w-full py-4 text-center text-lg font-bold text-white bg-brand-orange rounded-lg hover:bg-opacity-90 transition-all active:scale-[0.98]"
                                >
                                    {t('nav.talkToUs')}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />

            <AnimatePresence>
                {isSearchOpen && (
                    <SearchModal
                        key="global-search-modal"
                        onClose={() => setIsSearchOpen(false)}
                    />
                )}
            </AnimatePresence>
        </>

    );
};

export default Navbar;
