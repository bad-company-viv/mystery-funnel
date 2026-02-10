
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, ArrowRight, Gift, ChevronRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

export const ExitIntentPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { variant } = useABTest();

    useEffect(() => {
        const handleMouseLeave = (e) => {
            if (e.clientY <= 0) {
                triggerPopup();
            }
        };

        const triggerPopup = () => {
            const hasBeenShown = sessionStorage.getItem('exit_popup_shown');
            const lastClosed = localStorage.getItem('exit_popup_last_closed');
            const isRecentlyClosed = lastClosed && (Date.now() - parseInt(lastClosed)) < 24 * 60 * 60 * 1000;

            if (!hasBeenShown && !isRecentlyClosed) {
                setIsVisible(true);
                sessionStorage.setItem('exit_popup_shown', 'true');
                trackEvent({
                    eventType: 'display',
                    eventCategory: 'Engagement',
                    eventAction: 'Exit Intent Popup',
                    eventLabel: 'Shown',
                    variant
                });
            }
        };

        // Mobile back button intent (simplified)
        window.addEventListener('popstate', triggerPopup);
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('popstate', triggerPopup);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [variant]);

    const handleClose = () => {
        setIsVisible(false);
        localStorage.setItem('exit_popup_last_closed', Date.now().toString());
        trackEvent({
            eventType: 'click',
            eventCategory: 'Engagement',
            eventAction: 'Exit Intent Popup',
            eventLabel: 'Closed',
            variant
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            trackEvent({
                eventType: 'form',
                eventCategory: 'Lead Capture',
                eventAction: 'Exit Intent Submit',
                eventLabel: email,
                variant
            });
            // In a real app, send to API here
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(234,179,8,0.15)]"
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-6 right-6 p-2 text-zinc-500 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="p-10 text-center">
                            {!isSubmitted ? (
                                <>
                                    <div className="w-20 h-20 bg-yellow-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-yellow-500/20">
                                        <Gift className="w-10 h-10 text-yellow-500" />
                                    </div>

                                    <h2 className="text-4xl font-black text-white mb-4 uppercase italic">Wait! Don't Miss Out.</h2>
                                    <p className="text-zinc-500 mb-10 leading-relaxed">
                                        Get an exclusive <span className="text-yellow-500 font-bold">15% discount code</span> for your first booking. Enter your email and we'll send it right over!
                                    </p>

                                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                        <div className="relative">
                                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                            <input
                                                type="email"
                                                required
                                                placeholder="your@email.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-5 pl-16 pr-6 text-white placeholder:text-zinc-700 focus:outline-none focus:border-yellow-500/50 transition-all"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 group shadow-lg shadow-yellow-500/10 active:scale-95 transition-all"
                                        >
                                            Claim My Discount <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-2">
                                            No spam. Only rewards and adventure.
                                        </p>
                                    </form>
                                </>
                            ) : (
                                <div className="py-10">
                                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/20">
                                        <Gift className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h2 className="text-4xl font-black text-white mb-4 uppercase italic">YOU'RE ALL SET!</h2>
                                    <p className="text-zinc-500 mb-8 max-w-sm mx-auto">
                                        Check your email for your 15% discount code. We can't wait to see you at Mystery Rooms!
                                    </p>
                                    <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800 font-mono text-yellow-500 font-bold text-2xl tracking-[0.2em]">
                                        MYSTERY15
                                    </div>
                                    <button
                                        onClick={handleClose}
                                        className="mt-10 text-zinc-400 hover:text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 mx-auto"
                                    >
                                        Back to Adventure <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="bg-zinc-900/50 py-4 border-t border-white/5">
                            <div className="flex justify-center gap-8 opacity-40">
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-zinc-500">
                                    <Star className="w-3 h-3" /> Secure Data
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-zinc-500">
                                    <Star className="w-3 h-3" /> Instant Delivery
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
