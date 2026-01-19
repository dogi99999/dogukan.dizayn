import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Instagram, Youtube, Dribbble, Globe, Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();
    const [email, setEmail] = useState('');

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent('Bülten Aboneliği');
        const body = encodeURIComponent(`Bültene abone olmak isteyen e-posta: ${email}`);
        window.location.href = `mailto:info@dogukandizayn.com?subject=${subject}&body=${body}`;
        setEmail('');
    };

    const companyLinks = [
        { name: t('footer.about'), href: '#founder' },
        { name: t('footer.portfolio'), href: '#portfolio' },
        { name: t('footer.benefits'), href: '#problems' },
        { name: t('footer.results'), href: '#testimonials' },
    ];

    const servicesData = t('services', { returnObjects: true }) || [];
    const serviceLinks = servicesData.slice(0, 4).map(s => ({
        name: s.title,
        href: '#services'
    }));

    const quickLinks = [
        { name: t('footer.plans'), href: '#plans' },
        { name: t('footer.faq'), href: '#faq' },
        { name: t('footer.caseStudies'), href: '#portfolio' },
        { name: t('footer.contact'), href: '#contact' },
    ];

    const socialLinks = [
        { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/do%C4%9Fukan-i%C5%9F%C3%A7i-300678221/', name: 'LinkedIn' },
        { icon: <Instagram size={20} />, href: 'https://www.instagram.com/dogukan_isci/', name: 'Instagram' },
    ];

    const contactInfo = [
        { icon: <Mail size={18} />, label: t('footer.email'), value: 'info@dogukandizayn.com' },
        { icon: <Phone size={18} />, label: t('footer.phone'), value: '+90 554 911 85 32' },
        { icon: <MapPin size={18} />, label: t('footer.address'), value: t('footer.addressValue') }
    ];

    return (
        <footer className="bg-brand-black border-t border-white/5 relative overflow-hidden">
            {/* Background gradient effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-brand-orange/5 via-transparent to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">

                    {/* Logo & About Section - Takes 4 columns */}
                    <div className="lg:col-span-4">
                        <motion.a
                            href="#hero"
                            whileHover={{ scale: 1.05 }}
                            className="flex flex-col mb-6 group"
                        >
                            <span className="text-2xl font-bold tracking-tight text-white">
                                Doğukan<span className="text-brand-orange">.</span>dizayn
                            </span>
                            <span className="text-[11px] font-semibold text-brand-orange uppercase tracking-[0.15em] mt-2 relative">
                                {t('hero.agencyTitle')}
                            </span>
                        </motion.a>
                        <p className="text-text-gray text-sm leading-relaxed mb-6 max-w-sm">
                            {t('hero.subheadline')}
                        </p>

                        {/* Social Links */}
                        <div className="mb-6">
                            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
                                {t('footer.followUs')}
                            </h4>
                            <div className="flex items-center gap-3">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.href}
                                        whileHover={{ y: -3, scale: 1.1 }}
                                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 text-white border border-white/10 hover:bg-brand-orange hover:border-brand-orange transition-all duration-300"
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Company Links - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-wider">
                            {t('footer.company')}
                        </h4>
                        <ul className="space-y-3">
                            {companyLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-text-gray text-sm hover:text-brand-orange transition-colors duration-300 flex items-center group"
                                    >
                                        <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Links - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-wider">
                            {t('footer.servicesTitle')}
                        </h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-text-gray text-sm hover:text-brand-orange transition-colors duration-300 flex items-center group"
                                    >
                                        <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-wider">
                            {t('footer.quickLinks')}
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-text-gray text-sm hover:text-brand-orange transition-colors duration-300 flex items-center group"
                                    >
                                        <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Section - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white text-sm font-semibold mb-6 uppercase tracking-wider">
                            {t('footer.newsletter')}
                        </h4>
                        <p className="text-text-gray text-xs mb-4 leading-relaxed">
                            {t('footer.newsletterDesc')}
                        </p>
                        <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={t('footer.emailPlaceholder')}
                                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-text-gray/50 focus:outline-none focus:border-brand-orange transition-colors"
                                    required
                                />
                            </div>
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full px-4 py-2.5 bg-brand-orange text-white text-sm font-medium rounded-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
                            >
                                <Send size={16} />
                                {t('footer.subscribe')}
                            </motion.button>
                        </form>
                    </div>
                </div>

                {/* Contact Info Bar */}
                <div className="border-t border-white/5 pt-8 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="flex items-start gap-3 group">
                                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 flex-shrink-0">
                                    {info.icon}
                                </div>
                                <div>
                                    <p className="text-text-gray text-xs uppercase tracking-wider mb-1">
                                        {info.label}
                                    </p>
                                    <p className="text-white text-sm font-medium">
                                        {info.value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-center md:text-left">
                        <p className="text-text-gray text-sm font-light">
                            &copy; 2026 {t('footer.rights')} by <span className="text-white font-medium">Doğukan.dizayn</span>
                        </p>
                    </div>
                    <div className="text-center md:text-right">
                        <p className="text-text-gray/70 text-xs uppercase tracking-wider">
                            {t('footer.tagline')}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
