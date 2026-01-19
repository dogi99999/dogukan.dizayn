import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Testimonials = () => {
    const { t } = useLanguage();
    const scrollRef = useRef(null);

    const testimonials = t('testimonials.items', { returnObjects: true }) || [];

    // Auto-scroll functionality
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollInterval;
        let isPaused = false;

        const startScroll = () => {
            scrollInterval = setInterval(() => {
                if (!isPaused && scrollContainer) {
                    // Scroll by 1 pixel for smooth continuous movement
                    scrollContainer.scrollLeft += 1;

                    // Reset to beginning when reaching the end
                    if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
                        scrollContainer.scrollLeft = 0;
                    }
                }
            }, 30); // Medium speed - adjust for faster/slower
        };

        startScroll();

        // Pause on hover
        const handleMouseEnter = () => {
            isPaused = true;
        };

        const handleMouseLeave = () => {
            isPaused = false;
        };

        scrollContainer.addEventListener('mouseenter', handleMouseEnter);
        scrollContainer.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            clearInterval(scrollInterval);
            if (scrollContainer) {
                scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
                scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [testimonials]);

    const renderStars = (rating) => {
        return Array.from({ length: 5 }).map((_, index) => (
            <Star
                key={index}
                size={16}
                className={index < rating ? 'fill-brand-orange text-brand-orange' : 'text-gray-600'}
            />
        ));
    };

    return (
        <section id="testimonials" className="py-24 bg-brand-black relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-orange/5 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        {t('testimonials.title')}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-text-gray text-lg"
                    >
                        {t('testimonials.subtitle')}
                    </motion.p>
                </div>

                {/* Testimonials Carousel */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-hidden pb-4"
                    style={{
                        scrollBehavior: 'auto',
                        cursor: 'default',
                        userSelect: 'none'
                    }}
                >
                    {/* Duplicate testimonials for infinite scroll effect */}
                    {[...testimonials, ...testimonials].map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex-shrink-0 w-[400px] bg-brand-gray/30 backdrop-blur-sm border-2 border-brand-orange rounded-2xl p-8 relative group hover:bg-brand-gray/50 transition-all duration-300"
                            style={{ pointerEvents: 'none' }}
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 text-brand-orange/20">
                                <Quote size={48} />
                            </div>

                            {/* Customer Info */}
                            <div className="flex items-center gap-4 mb-6 relative z-10">
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full border-2 border-brand-orange overflow-hidden bg-white/5">
                                        <img
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                            }}
                                        />
                                    </div>
                                    {/* Orange glow effect */}
                                    <div className="absolute inset-0 rounded-full border-2 border-brand-orange blur-sm opacity-50"></div>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-lg">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-text-gray text-sm">
                                        {testimonial.position}
                                    </p>
                                </div>
                            </div>

                            {/* Rating Stars */}
                            <div className="flex gap-1 mb-4">
                                {renderStars(testimonial.rating)}
                            </div>

                            {/* Testimonial Text */}
                            <p className="text-text-gray leading-relaxed text-sm">
                                "{testimonial.text}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
