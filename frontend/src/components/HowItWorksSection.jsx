
import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Brain, Trophy } from 'lucide-react';

export const HowItWorksSection = () => {
    const steps = [
        {
            step: "01",
            title: "PREPARE",
            desc: "Assemble your team and choose your mission.",
            icon: Search,
            gradient: "from-blue-500 to-indigo-500"
        },
        {
            step: "02",
            title: "SOLVE",
            desc: "Search for clues and crack intricate puzzles inside.",
            icon: Brain,
            gradient: "from-yellow-500 to-orange-500"
        },
        {
            step: "03",
            title: "ESCAPE",
            desc: "Beat the clock in 60 minutes to win your glory.",
            icon: Trophy,
            gradient: "from-green-500 to-emerald-500"
        }
    ];

    return (
        <section className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-5xl font-black text-center mb-20 uppercase tracking-tighter">
                    THE JOURNEY TO <span className="text-yellow-500">VICTORY.</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-12 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-zinc-900 -z-0"></div>

                    {steps.map((item, i) => {
                        const Icon = item.icon;
                        const ref = useRef(null);
                        const isInView = useInView(ref, { once: true, amount: 0.5 });

                        return (
                            <motion.div
                                key={i}
                                ref={ref}
                                className="text-center relative z-10 group"
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                            >
                                <div className="w-24 h-24 mb-8 mx-auto relative">
                                    <div className="absolute inset-0 bg-zinc-900 rounded-3xl rotate-6 group-hover:rotate-12 transition-transform duration-300"></div>
                                    <div className="absolute inset-0 bg-zinc-900 rounded-3xl -rotate-3 border border-white/5 flex items-center justify-center">
                                        <Icon className="w-10 h-10 text-yellow-500" />
                                    </div>
                                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-yellow-500 text-black rounded-full flex items-center justify-center font-black text-sm border-4 border-zinc-950">
                                        {item.step}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black mb-4 uppercase tracking-wider">{item.title}</h3>
                                <p className="text-zinc-500 leading-relaxed max-w-[250px] mx-auto">{item.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
