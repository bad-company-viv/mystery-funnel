
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ShieldAlert, Star, Users, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

import MindfallImg from '../assets/city/mindfall.jpg';
import BlackoutImg from '../assets/city/blackout.jpg';
import MagicPortalImg from '../assets/city/magic_portal.jpg';

const ALL_GAMES = [
    {
        id: 1,
        title: "Operation Mindfall",
        theme: "Interactive AR | GPS Based",
        difficulty: 3,
        players: "2-8",
        image: MindfallImg,
        icon: <Brain className="w-8 h-8 text-white" />,
        description: "Spider Technologies has developed a mind control virus. Stop them by obtaining the antidote before it's too late.",
        featured: true
    },
    {
        id: 2,
        title: "Blackout",
        theme: "City Emergency",
        difficulty: 4,
        players: "2-8",
        image: BlackoutImg,
        icon: <ShieldAlert className="w-8 h-8 text-white" />,
        description: "Hackers have caused a massive blackout. You have 60 minutes to restore power and prevent a total city-wide catastrophe.",
        featured: true
    },
    {
        id: 3,
        title: "Magic Portal",
        theme: "Fantasy Adventure",
        difficulty: 3,
        players: "2-8",
        image: MagicPortalImg,
        icon: <Star className="w-8 h-8 text-white" />,
        description: "Magic portals are broken. Solve puzzles in enchanted places to re-seal the portal and save our world from chaos.",
        featured: true
    },
];

export const GamesSection = () => {
    const { variant } = useABTest();

    const handleBookGame = (game) => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'Booking',
            eventAction: 'Game Selection',
            eventLabel: game.title,
            variant
        });
        window.location.href = 'https://bookings.mysteryrooms.in/';
    };

    return (
        <section id="missions" className="py-24 bg-zinc-900 border-t border-zinc-800">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">PICK YOUR ADVENTURE</h2>
                    <p className="text-zinc-400 text-lg">From high-stakes heists to supernatural mysteries, choose the challenge that tests your team's limits.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {ALL_GAMES.map((game, index) => (
                            <motion.div
                                key={game.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group relative bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-500/50 transition-all duration-300 shadow-xl hover:shadow-yellow-900/10 flex flex-col"
                            >
                                <div className="h-64 relative overflow-hidden">
                                    <img
                                        src={game.image}
                                        alt={game.title}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
                                    <div className="absolute top-4 right-4 z-20 bg-yellow-500 text-black text-[10px] font-black px-2 py-1 uppercase tracking-widest shadow-lg rounded">
                                        Difficulty: {game.difficulty}/5
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="text-xs font-bold text-yellow-500 uppercase tracking-[0.2em] mb-3">{game.theme}</div>
                                    <h3 className="text-2xl font-black mb-4 uppercase italic group-hover:text-white transition-colors">
                                        {game.title}
                                    </h3>
                                    <p className="text-zinc-500 text-sm leading-relaxed mb-8 line-clamp-2">
                                        {game.description}
                                    </p>

                                    <div className="mt-auto">
                                        <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-900">
                                            <div className="flex items-center gap-2 text-zinc-400 text-xs font-bold uppercase">
                                                <Users className="w-4 h-4 text-zinc-600" />
                                                <span>{game.players} Players</span>
                                            </div>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <div key={i} className={`w-3 h-1.5 rounded-full ${i < game.difficulty ? 'bg-yellow-500' : 'bg-zinc-800'}`}></div>
                                                ))}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleBookGame(game)}
                                            className="w-full bg-zinc-900 hover:bg-yellow-500 text-white hover:text-black font-black py-4 rounded-2xl transition-all duration-300 uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                                        >
                                            Book Mission <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
};
