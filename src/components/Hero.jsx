import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroBanner from '../assets/hero-banner.png';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <div ref={ref} className="relative h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y: yBg }}
                className="absolute inset-0 -z-10"
            >
                <img
                    src={heroBanner}
                    alt="Peaceful sunrise over calm waters"
                    className="w-full h-full object-cover opacity-90 scale-110"
                />
                {/* Gradient Adjustment for Dark/Light Mode blending */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-50 via-black/20 to-transparent dark:from-neutral-950 dark:via-black/40 transition-colors duration-500" />
            </motion.div>

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white/20 rounded-full blur-md"
                        style={{
                            width: Math.random() * 60 + 20,
                            height: Math.random() * 60 + 20,
                            top: Math.random() * 100 + "%",
                            left: Math.random() * 100 + "%",
                        }}
                        animate={{
                            y: [0, -40, 0],
                            x: [0, Math.random() * 30 - 15, 0],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 4,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <motion.div
                style={{ y: yText }}
                className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-bold mb-6 tracking-tight drop-shadow-lg"
                >
                    You Are Not Alone
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-3xl font-light opacity-95 mb-10 drop-shadow-md max-w-2xl mx-auto leading-relaxed"
                >
                    Together we find strength, hope, and courage in every step of the journey.
                </motion.p>
                <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-teal-500/90 hover:bg-teal-500 text-white rounded-full font-semibold text-lg transition-all shadow-xl hover:shadow-2xl border border-teal-400/30 backdrop-blur-sm dark:bg-teal-600/90 dark:hover:bg-teal-600"
                    onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                >
                    Get Support
                </motion.button>
            </motion.div>
        </div>
    );
};

export default Hero;
