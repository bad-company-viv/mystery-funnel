
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ShieldCheck, RefreshCcw, Headset, MessageCircle } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

const FAQS = [
    {
        question: "What is the recommended age for players?",
        answer: "The minimum age to play is 10 years. Players under 10 must be accompanied by an adult. There is no upper age limit—anyone with a sense of adventure can join!",
        category: "experience"
    },
    {
        question: "How many people can play together?",
        answer: "Our missions accommodate 2 to 10 players at a time. For the most immersive experience, we recommend a team of 4 to 6 people.",
        category: "experience"
    },
    {
        question: "How long does the entire experience take?",
        answer: "The game duration is 60 minutes, but please allow 90 minutes in total. This includes 15 minutes for a safety briefing before you start and 15 minutes for debriefing and photos afterward.",
        category: "experience"
    },
    {
        question: "What if we get stuck or can't escape?",
        answer: "Don't worry! A dedicated Game Master monitors your progress via CCTV and provides hints if you're stuck. If you can't escape in 60 minutes, the door will be opened automatically.",
        category: "experience"
    },
    {
        question: "Can we use our phones or take photos?",
        answer: "No cell phones, cameras, or electronic devices are allowed inside the rooms to maintain the mystery. We provide secure lockers for your belongings.",
        category: "safety"
    },
    {
        question: "Do I need any special knowledge or strength?",
        answer: "Not at all. Our games are designed to test your logic and teamwork, not your physical strength or academic knowledge. Just bring your wits!",
        category: "experience"
    }
];

export const FrictionReducerSection = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const { variant } = useABTest();

    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
        trackEvent({
            eventType: 'click',
            eventCategory: 'Engagement',
            eventAction: 'FAQ Toggle',
            eventLabel: FAQS[index].question,
            variant
        });
    };

    return (
        <section className="py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20">
                    <div className="lg:w-2/5">
                        <div className="inline-flex items-center gap-2 text-yellow-500 font-bold uppercase tracking-[0.2em] text-xs mb-6">
                            <HelpCircle className="w-4 h-4" /> Questions?
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase leading-tight italic">
                            WE'VE GOT YOUR <span className="text-yellow-500">BACK.</span>
                        </h2>

                        <div className="space-y-6 mb-12">
                            <div className="flex items-start gap-4 p-6 bg-zinc-900/50 rounded-3xl border border-white/5">
                                <ShieldCheck className="w-8 h-8 text-green-500" />
                                <div>
                                    <h4 className="text-white font-black uppercase text-sm mb-1">100% Satisfaction Guarantee</h4>
                                    <p className="text-zinc-500 text-xs leading-relaxed">If you don't enjoy the experience, talk to our manager for a full refund or a free replay.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-6 bg-zinc-900/50 rounded-3xl border border-white/5">
                                <RefreshCcw className="w-8 h-8 text-blue-500" />
                                <div>
                                    <h4 className="text-white font-black uppercase text-sm mb-1">Free Rescheduling</h4>
                                    <p className="text-zinc-500 text-xs leading-relaxed">Life happens. Reschedule your slot up to 12 hours before the game at no extra cost.</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-yellow-500/5 border border-yellow-500/10">
                            <h4 className="text-white font-black uppercase text-sm mb-6 flex items-center gap-2">
                                <Headset className="w-4 h-4 text-yellow-500" /> Need Help Now?
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                <a href="tel:07969296776" className="flex flex-col items-center p-4 bg-zinc-900 rounded-2xl hover:bg-yellow-500 hover:text-black transition-all group">
                                    <span className="text-xs font-black uppercase tracking-widest mb-1">Call Us</span>
                                    <span className="text-[10px] text-zinc-500 group-hover:text-black/60 uppercase">9 AM - 11 PM</span>
                                </a>
                                <a href="https://wa.me/917428844854" className="flex flex-col items-center p-4 bg-zinc-900 rounded-2xl hover:bg-green-500 hover:text-white transition-all group">
                                    <MessageCircle className="w-5 h-5 mb-1 text-green-500 group-hover:text-white" />
                                    <span className="text-xs font-black uppercase tracking-widest">WhatsApp</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-3/5">
                        <div className="space-y-4">
                            {FAQS.map((faq, i) => (
                                <div key={i} className="rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden transition-all">
                                    <button
                                        onClick={() => handleToggle(i)}
                                        className="w-full p-6 flex items-center justify-between text-left hover:bg-zinc-900/50 transition-colors"
                                    >
                                        <span className="font-bold text-lg text-zinc-200">{faq.question}</span>
                                        <ChevronDown className={`w-5 h-5 text-yellow-500 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {openIndex === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="border-t border-zinc-900"
                                            >
                                                <div className="p-6 text-zinc-400 leading-relaxed text-sm">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
