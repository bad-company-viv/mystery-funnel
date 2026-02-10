
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, ShieldCheck, Users } from 'lucide-react';
import { useABTest } from './ABTestProvider';
import { trackEvent } from '../utils/analytics';

export const HeroSection = () => {
    const { variant, config } = useABTest();

    const handleCTAClick = (action) => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'CTA',
            eventAction: action,
            eventLabel: config.ctaCopy.primary,
            variant
        });
        if (action === 'Hero Primary') {
            window.location.href = 'https://bookings.mysteryrooms.in/';
        }
    };

    return (
        <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-900/40 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2574&auto=format&fit=crop"
                    alt="Escape Room Background"
                    className="w-full h-full object-cover opacity-50 grayscale contrast-125"
                />
            </div>

            <div className={`relative z-20 container mx-auto px-6 flex flex-col ${config.heroLayout === 'centered' ? 'items-center text-center' : 'lg:flex-row items-center text-left gap-12'}`}>
                <motion.div
                    className={`${config.heroLayout === 'centered' ? 'max-w-4xl' : 'lg:w-1/2'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-yellow-500 font-bold tracking-[0.3em] text-sm md:text-base mb-4 block animate-pulse drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]">
                        {config.headlines.urgency.toUpperCase()}
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none tracking-tighter text-white drop-shadow-2xl">
                        {config.headlines.hero.split(' ').map((word, i) => (
                            <span key={i} className={word === '60' || word === '#1' || word === 'REALITY' ? 'text-yellow-500' : ''}>
                                {word}{' '}
                            </span>
                        ))}
                        <br />
                        <div className="relative inline-block mt-2">
                            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-zinc-200 to-zinc-600">
                                {config.headlines.subHero}
                            </span>
                        </div>
                    </h1>

                    <p className={`text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed border-l-2 border-yellow-500 pl-6 ${config.heroLayout === 'centered' ? 'max-w-2xl mx-auto text-left' : ''}`}>
                        {variant === 'A'
                            ? "This isn't just a game. It's a test of your wits. Locked in a room or racing through the city. The clock is ticking. Will you break out... or break down?"
                            : "Experience India's highest-rated escape rooms. Build teamwork, solve complex puzzles, and create memories that last a lifetime. Book your 60-minute adventure today."
                        }
                    </p>

                    <div className={`flex flex-col sm:flex-row gap-4 mb-8 ${config.heroLayout === 'centered' ? 'justify-center' : ''}`}>
                        <button
                            onClick={() => handleCTAClick('Hero Primary')}
                            className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 group transition-all shadow-lg hover:shadow-yellow-500/20">
                            {config.ctaCopy.primary}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => handleCTAClick('Hero Secondary')}
                            className="border border-zinc-700 hover:border-white text-zinc-300 hover:text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all">
                            <Play className="w-5 h-5" /> {config.ctaCopy.secondary}
                        </button>
                    </div>

                    <div className={`flex flex-wrap gap-6 items-center text-xs text-zinc-500 font-bold uppercase tracking-widest ${config.heroLayout === 'centered' ? 'justify-center' : ''}`}>
                        <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span>4.8/5 Rating</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-yellow-500" />
                            <span>500k+ Players</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-yellow-500" />
                            <span>Secure Booking</span>
                        </div>
                    </div>
                </motion.div>

                {config.heroLayout === 'split' && (
                    <motion.div
                        className="lg:w-1/2 relative"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1550100136-e092101726f4?q=80&w=2574&auto=format&fit=crop"
                                alt="Players solving mystery"
                                className="w-full aspect-square object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6 p-4 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-2xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                                    <span className="text-white font-bold text-sm tracking-wide">12 people viewing right now</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-zinc-500 flex flex-col items-center gap-2 cursor-pointer hover:text-yellow-400 transition-colors"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <span className="text-xs tracking-widest uppercase">Explore Missions</span>
                <ArrowRight className="w-4 h-4 rotate-90" />
            </motion.div>
        </header>
    );
};
