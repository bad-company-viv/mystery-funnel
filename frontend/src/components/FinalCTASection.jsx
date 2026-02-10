
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Star } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

export const FinalCTASection = () => {
    const { variant, config } = useABTest();

    const handleBookNow = () => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'CTA',
            eventAction: 'Final CTA',
            eventLabel: config.ctaCopy.primary,
            variant
        });
        window.location.href = 'https://bookings.mysteryrooms.in/';
    };

    return (
        <section className="py-32 bg-yellow-500 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/2 -right-1/4 w-full h-full border-[100px] border-black rounded-full opacity-20"
                ></motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="inline-flex items-center gap-2 mb-6 text-black font-black uppercase tracking-[0.3em] text-sm">
                        <Star className="w-4 h-4 fill-current" /> No. 1 in India
                        <Star className="w-4 h-4 fill-current" />
                    </div>
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-10 text-black uppercase leading-none italic">
                        {config.headlines.finalCTA}
                    </h2>

                    <div className="flex flex-col items-center gap-8">
                        <button
                            onClick={handleBookNow}
                            className="bg-black hover:bg-zinc-900 text-yellow-500 px-12 py-6 rounded-full font-black text-2xl flex items-center gap-3 transition-all transform hover:scale-105 shadow-2xl group"
                        >
                            {config.ctaCopy.primary.toUpperCase()}
                            <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                        </button>

                        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-black/60 font-black uppercase text-xs tracking-widest">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" /> 60-Second Booking
                            </div>
                            <div className="flex items-center gap-2 uppercase tracking-widest">
                                Best Price Guaranteed
                            </div>
                            <div className="flex items-center gap-2">
                                Family & Corporate Friendly
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
