
import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export const SocialProofBar = () => {
    const stats = [
        { label: "Locations", value: "20+" },
        { label: "Games Played", value: "500k+" },
        { label: "Avg Rating", value: "4.8/5" },
        { label: "Corporate Clients", value: "300+" },
    ];

    return (
        <section className="bg-zinc-900 border-y border-zinc-800 py-6 relative z-20">
            <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, i) => {
                    const ref = useRef(null);
                    const isInView = useInView(ref, { once: true, amount: 0.5 });
                    return (
                        <motion.div
                            key={i}
                            ref={ref}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-zinc-500 text-xs md:text-sm uppercase tracking-wider">{stat.label}</div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};
