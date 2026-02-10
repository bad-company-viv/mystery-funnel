
import React, { useState, useEffect } from 'react';
import { useABTest } from './ABTestProvider';
import { trackEvent } from '../utils/analytics';
import { Phone } from 'lucide-react';

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { variant, config } = useABTest();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleBookNow = () => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'CTA',
            eventAction: 'Header Book Now',
            eventLabel: config.ctaCopy.mobile,
            variant
        });
        window.location.href = 'https://bookings.mysteryrooms.in/';
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-950/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img src="/images/logo.png" alt="Mystery Rooms India" className="h-12 md:h-16 w-auto object-contain drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                </div>

                <div className="flex items-center gap-4">
                    <a href="tel:07969296776" className="hidden md:flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm font-bold">07969296776</span>
                    </a>
                    <button
                        onClick={handleBookNow}
                        className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2 rounded-full font-bold text-sm tracking-wide transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(234,179,8,0.4)]">
                        {config.ctaCopy.mobile.toUpperCase()}
                    </button>
                </div>
            </div>
        </nav>
    );
};
