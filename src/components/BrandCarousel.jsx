import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Marquee = ({ items, direction = "left", speed = 50 }) => {
    const isLeft = direction === "left";

    // We duplicate the items to ensure seamless scrolling
    const marqueeItems = [...items, ...items, ...items, ...items];

    return (
        <div className="flex overflow-hidden py-4 select-none relative z-10">
            {/* Gradient masks for smooth fade edges */}
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-brand-black to-transparent z-20 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-brand-black to-transparent z-20 pointer-events-none"></div>

            <motion.div
                initial={{ x: isLeft ? 0 : "-50%" }}
                animate={{ x: isLeft ? "-50%" : 0 }}
                transition={{
                    duration: speed,
                    ease: "linear",
                    repeat: Infinity,
                }}
                className="flex gap-6 whitespace-nowrap"
            >
                {marqueeItems.map((item, idx) => (
                    <div
                        key={idx}
                        className="px-8 py-4 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm flex items-center justify-center min-w-[200px]"
                    >
                        <span className="text-xl md:text-2xl font-bold text-white/90 uppercase tracking-wider">
                            {item}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

const BrandCarousel = () => {
    const { t } = useLanguage();

    // Content to display in the carousel
    const ROW_1 = [
        t('marquee.strategy'),
        t('marquee.design'),
        t('marquee.web'),
        t('marquee.branding'),
        t('marquee.mobile'),
        t('marquee.seo'),
        t('marquee.content'),
        t('marquee.growth')
    ];

    const ROW_2 = [
        "React", "Tailwind CSS", "Next.js", "TypeScript", "Node.js",
        "Framer Motion", "Vite", "GraphQL"
    ];

    return (
        <section className="py-20 bg-brand-black w-full border-b border-white/5 overflow-hidden">
            <div className="mb-12 text-center">
                <p className="text-sm font-medium text-brand-orange tracking-widest uppercase">{t('technologies')}</p>
            </div>
            <div className="flex flex-col gap-8">
                <Marquee items={ROW_1} direction="left" speed={60} />
                <Marquee items={ROW_2} direction="right" speed={60} />
            </div>
        </section>
    );
};

export default BrandCarousel;
