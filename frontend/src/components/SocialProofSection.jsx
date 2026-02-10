
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck, Award, ThumbsUp } from 'lucide-react';

export const SocialProofSection = () => {
    return (
        <section className="py-24 bg-zinc-900 border-t border-zinc-800">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-20">
                    <div className="flex items-center gap-1 text-yellow-500 mb-6">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase italic leading-tight">
                        TRUSTED BY <span className="text-yellow-500">500,000+</span> ADVENTURERS.
                    </h2>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/5">
                                <ShieldCheck className="w-6 h-6 text-green-500" />
                            </div>
                            <span className="text-zinc-400 text-sm font-black uppercase tracking-widest">Verified Reviews</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/5">
                                <Award className="w-6 h-6 text-yellow-500" />
                            </div>
                            <span className="text-zinc-400 text-sm font-black uppercase tracking-widest">No. 1 Rated Experience</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/5">
                                <ThumbsUp className="w-6 h-6 text-blue-500" />
                            </div>
                            <span className="text-zinc-400 text-sm font-black uppercase tracking-widest">99.9% Satisfaction</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
