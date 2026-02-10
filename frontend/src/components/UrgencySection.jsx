
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

const MOCK_SLOTS = [
    { time: "11:00 AM", spotsAvailable: 8, totalSpots: 8, isFullyBooked: false },
    { time: "01:00 PM", spotsAvailable: 2, totalSpots: 8, isFullyBooked: false },
    { time: "03:00 PM", spotsAvailable: 5, totalSpots: 8, isFullyBooked: false },
    { time: "05:00 PM", spotsAvailable: 1, totalSpots: 8, isFullyBooked: false },
    { time: "07:00 PM", spotsAvailable: 0, totalSpots: 8, isFullyBooked: true },
    { time: "09:00 PM", spotsAvailable: 3, totalSpots: 8, isFullyBooked: false },
];

export const UrgencySection = () => {
    const [selectedDate, setSelectedDate] = useState('Today');
    const [viewingCount, setViewingCount] = useState(14);
    const { variant } = useABTest();

    useEffect(() => {
        const interval = setInterval(() => {
            setViewingCount(prev => Math.max(8, Math.min(25, prev + (Math.random() > 0.5 ? 1 : -1))));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleSlotClick = (slot) => {
        trackEvent({
            eventType: 'click',
            eventCategory: 'Booking',
            eventAction: 'Slot Selection',
            eventLabel: slot.time,
            variant
        });
        window.location.href = 'https://bookings.mysteryrooms.in/';
    };

    return (
        <section className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
                <Clock className="w-96 h-96 text-yellow-500" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            Slots Filling Fast
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight uppercase">
                            DON'T MISS YOUR <span className="text-yellow-500">CHANCE.</span>
                        </h2>
                        <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                            Weekend slots are 90% booked across all centers. Check real-time availability and secure your adventure before it's gone.
                        </p>

                        <div className="flex gap-4 p-1 bg-zinc-900 rounded-2xl w-fit mb-10">
                            {['Today', 'Tomorrow', 'Weekend'].map(date => (
                                <button
                                    key={date}
                                    onClick={() => setSelectedDate(date)}
                                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${selectedDate === date ? 'bg-yellow-500 text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
                                >
                                    {date}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-4 text-sm text-zinc-500 mb-8">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-yellow-500" />
                                <span>{viewingCount} people viewing slots right now</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div className="bg-zinc-900/50 backdrop-blur-sm p-8 rounded-3xl border border-white/5 shadow-2xl">
                            <div className="grid grid-cols-2 gap-4">
                                {MOCK_SLOTS.map((slot, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={!slot.isFullyBooked ? { scale: 1.02 } : {}}
                                        whileTap={!slot.isFullyBooked ? { scale: 0.98 } : {}}
                                        onClick={() => !slot.isFullyBooked && handleSlotClick(slot)}
                                        className={`relative p-5 rounded-2xl border transition-all ${slot.isFullyBooked
                                            ? 'bg-zinc-950/50 border-zinc-800 opacity-50 cursor-not-allowed'
                                            : 'bg-zinc-900 border-zinc-800 hover:border-yellow-500/50 cursor-pointer shadow-lg hover:shadow-yellow-900/10'}`}
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="text-zinc-300 font-mono font-bold">{slot.time}</div>
                                            {slot.spotsAvailable <= 2 && !slot.isFullyBooked && (
                                                <div className="text-[10px] font-black text-red-500 bg-red-500/10 px-2 py-0.5 rounded uppercase tracking-tighter">
                                                    Only {slot.spotsAvailable} left!
                                                </div>
                                            )}
                                        </div>

                                        <div className={`text-xs font-bold uppercase tracking-widest ${slot.isFullyBooked ? 'text-zinc-600' : slot.spotsAvailable <= 2 ? 'text-red-500' : 'text-green-500'}`}>
                                            {slot.isFullyBooked ? 'Fully Booked' : 'Available'}
                                        </div>

                                        <div className="mt-4 h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-1000 ${slot.isFullyBooked ? 'bg-zinc-700 w-full' : slot.spotsAvailable <= 2 ? 'bg-red-500' : 'bg-green-500'}`}
                                                style={{ width: `${((slot.totalSpots - slot.spotsAvailable) / slot.totalSpots) * 100}%` }}
                                            ></div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-zinc-500">
                                    <ShieldCheck className="w-4 h-4 text-green-500" />
                                    <span>Instant confirmation via Email & SMS</span>
                                </div>
                                <button
                                    onClick={() => window.location.href = 'https://bookings.mysteryrooms.in/'}
                                    className="text-yellow-500 font-bold text-sm flex items-center gap-2 group"
                                >
                                    View All Times <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
