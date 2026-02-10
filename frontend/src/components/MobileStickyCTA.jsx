
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

export const MobileStickyCTA = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { variant, config } = useABTest();

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling 500px or past hero
            setIsVisible(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleCTAClick = () => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'Mobile',
            eventAction: 'Sticky CTA Click',
            eventLabel: config.ctaCopy.mobile,
            variant
        });
        window.location.href = 'https://bookings.mysteryrooms.in/';
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    className="fixed bottom-0 left-0 right-0 z-[60] p-4 md:hidden"
                >
                    <div className="bg-zinc-950 border border-white/10 p-2 rounded-2xl shadow-2xl backdrop-blur-lg flex items-center gap-2">
                        <a
                            href="tel:07969296776"
                            className="w-14 h-14 bg-zinc-900 rounded-xl flex items-center justify-center text-yellow-500 border border-white/5 active:bg-zinc-800 transition-colors"
                        >
                            <Phone className="w-6 h-6" />
                        </a>
                        <button
                            onClick={handleCTAClick}
                            className="flex-grow h-14 bg-yellow-500 text-black rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                        >
                            {config.ctaCopy.mobile} <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="text-[10px] text-center text-zinc-500 font-bold uppercase tracking-tighter mt-2 bg-black/40 py-1 rounded-full backdrop-blur-sm">
                        Quick Booking • 12 Slots Left Today
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
