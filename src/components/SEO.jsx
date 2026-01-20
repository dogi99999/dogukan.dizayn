import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

const SEO = () => {
    const { t } = useLanguage();

    // Fallback SEO values if not defined in translations
    const seo = t.seo || {
        title: "Doğukan Dizayn | Profesyonel Web Tasarım ve Geliştirme Ajansı",
        description: "Dönüşüm odaklı web siteleri, UI/UX tasarımı ve premium dijital çözümler.",
        keywords: "web tasarım, web geliştirme, ui/ux tasarımı"
    };

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{seo.title}</title>
            <meta name="description" content={seo.description} />
            <meta name="keywords" content={seo.keywords} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={seo.title} />
            <meta property="og:description" content={seo.description} />
            <meta property="og:image" content="https://dogukandizayn.com/og-image.jpg" /> {/* Replace with actual image URL */}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={seo.title} />
            <meta name="twitter:description" content={seo.description} />
            <meta name="twitter:image" content="https://dogukandizayn.com/og-image.jpg" /> {/* Replace with actual image URL */}

            {/* Canonical Link */}
            <link rel="canonical" href="https://dogukandizayn.com" />
        </Helmet>
    );
};

export default SEO;
