import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false); // Initially invisible until movement
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 300 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseEnter = () => setIsHovered(true);
        const handleMouseLeave = () => setIsHovered(false);

        window.addEventListener('mousemove', moveCursor);

        // Add event listeners to interactive elements
        const addListeners = () => {
            const interactiveElements = document.querySelectorAll('a, button, .interactive, [data-cursor="hover"]');
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', handleMouseEnter);
                el.addEventListener('mouseleave', handleMouseLeave);
            });
        };

        // Initial add
        addListeners();

        // Mutation observer to handle dynamically added elements
        const observer = new MutationObserver(addListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            observer.disconnect();
            const interactiveElements = document.querySelectorAll('a, button, .interactive, [data-cursor="hover"]');
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, [cursorX, cursorY, isVisible]);

    // Hide native cursor only on desktop/fine pointer devices
    useEffect(() => {
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (!isTouch) {
            document.body.style.cursor = 'none';
        }
        return () => {
            document.body.style.cursor = 'auto';
        };
    }, []);

    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null;

    return (
        <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center mix-blend-exclusion"
            style={{
                x: cursorXSpring,
                y: cursorYSpring,
                opacity: isVisible ? 1 : 0,
            }}
        >
            {/* Outer Ring */}
            <motion.div
                animate={{
                    scale: isHovered ? 1.5 : 1,
                    borderColor: isHovered ? '#FF5500' : 'rgba(255, 255, 255, 0.5)',
                    borderWidth: isHovered ? 2 : 1,
                }}
                className="w-8 h-8 rounded-full border border-white/50 transition-colors duration-200"
            />

            {/* Inner Dot */}
            <motion.div
                animate={{
                    scale: isHovered ? 2 : 1, // Slightly grow dot too
                    backgroundColor: isHovered ? '#FF5500' : '#FF5500'
                }}
                className="w-2 h-2 bg-brand-orange rounded-full absolute"
            />
        </motion.div>
    );
};

export default CustomCursor;
