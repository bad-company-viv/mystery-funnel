
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

export const WhatsAppButton = () => {
    const { variant } = useABTest();

    const handleWhatsAppClick = () => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'Mobile',
            eventAction: 'WhatsApp Click',
            eventLabel: 'Floating Button',
            variant
        });
        window.open('https://wa.me/917428844854?text=Hi, I want to book an escape room at Mystery Rooms.', '_blank');
    };

    return (
        <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleWhatsAppClick}
            className="fixed bottom-24 right-6 z-50 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl md:bottom-8 md:right-8 group"
        >
            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
            <MessageCircle className="w-8 h-8 relative z-10" />
            <span className="absolute right-full mr-4 bg-zinc-950 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-lg border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
                Book on WhatsApp
            </span>
        </motion.button>
    );
};
