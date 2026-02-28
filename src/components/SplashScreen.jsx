import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashScreen = ({ onFinish }) => {
    const [stage, setStage] = useState(0);

    // Timing logic matching the 6-second script exactly
    useEffect(() => {
        const timers = [
            setTimeout(() => setStage(1), 1000), // Scene 2 start
            setTimeout(() => setStage(2), 2000), // Scene 3 start
            setTimeout(() => setStage(3), 3000), // Scene 4 start
            setTimeout(() => setStage(4), 4000), // Scene 5 start
            setTimeout(() => setStage(5), 5000), // Scene 6 start
            setTimeout(() => onFinish(), 6500),  // End splash
        ];

        return () => timers.forEach(clearTimeout);
    }, [onFinish]);

    // Deep plum: #2D142C
    // Gold: #D4AF37

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black text-white font-sans">
            <AnimatePresence>
                {/* Scene 1: Soft golden light & particles (0-1s) */}
                {stage >= 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: stage === 0 ? 1 : 0.6, scale: 1 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <div className="w-[300px] h-[300px] bg-[#D4AF37] rounded-full blur-[100px] opacity-30"></div>
                    </motion.div>
                )}

                {/* Scene 2 & 5: Woman Silhouette & Background */}
                {stage >= 1 && stage < 5 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, backgroundColor: stage >= 3 ? '#2b1029' : '#1a0b19' }} // Background brightens slightly later
                        transition={{ duration: 1 }}
                        className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                        {/* Soft purple glow behind */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            transition={{ duration: 2 }}
                            className="absolute w-[400px] h-[400px] bg-purple-600 rounded-full blur-[120px]"
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, scale: stage >= 4 ? 1.05 : 1 }} // Scene 5: stands tall
                            transition={{ duration: 1.5 }}
                            className="relative z-10 w-64 h-64 md:w-80 md:h-80 flex flex-col items-center"
                        >
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F3E5AB] opacity-20 blur-xl"></div>

                            {/* Light burst when crown lands */}
                            {stage === 3 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
                                    transition={{ duration: 0.8 }}
                                    className="absolute top-[-100px] w-20 h-20 bg-[#D4AF37] rounded-full blur-[20px]"
                                />
                            )}
                        </motion.div>

                        {/* Text Overlay */}
                        <div className="absolute bottom-24 w-full text-center z-20">
                            <AnimatePresence mode="wait">
                                {stage === 1 && (
                                    <motion.p
                                        key="text1"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.8 }}
                                        className="text-xl md:text-2xl font-light text-[#E5E7EB] tracking-wider"
                                    >
                                        Every Dream Begins Small
                                    </motion.p>
                                )}
                                {(stage === 3 || stage === 4) && (
                                    <motion.p
                                        key="text2"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.8 }}
                                        className="text-2xl md:text-3xl font-medium text-[#D4AF37] tracking-widest mt-4"
                                    >
                                        Rise. Build. Lead.
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}

                {/* Scene 6: Logo Reveal (5-6s) */}
                {stage >= 5 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#2D142C] z-30"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="flex flex-col items-center"
                        >


                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] bg-clip-text text-transparent mb-3 tracking-widest">
                                GALLIQUEEN
                            </h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="text-sm md:text-base text-[#E5E7EB] tracking-widest uppercase font-light"
                            >
                                Empowering Local Women Businesses
                            </motion.p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SplashScreen;
