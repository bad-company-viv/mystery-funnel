
import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-zinc-950 border-t border-zinc-900 pt-20 pb-10 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
                    <div className="md:w-1/3">
                        <img src="/images/logo.png" alt="Mystery Rooms India" className="h-16 w-auto mb-8 drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]" />
                        <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                            India's premier real-life escape experience. Challenge your intellect, build teamwork, and create unforgettable memories with friends and family.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-yellow-500 transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:w-1/3">
                        <h4 className="text-white font-black uppercase text-sm tracking-[0.2em] mb-8 italic border-l-4 border-yellow-500 pl-4">Contact Info</h4>
                        <ul className="space-y-6">
                            <li className="flex items-center gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-yellow-500 border border-white/5 group-hover:bg-yellow-500 group-hover:text-black transition-all">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Call Centers</div>
                                    <div className="text-zinc-300 font-bold">07969296776</div>
                                </div>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-yellow-500 border border-white/5 group-hover:bg-yellow-500 group-hover:text-black transition-all">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Email Support</div>
                                    <div className="text-zinc-300 font-bold">info@mysteryrooms.in</div>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="md:w-1/3">
                        <h4 className="text-white font-black uppercase text-sm tracking-[0.2em] mb-8 italic border-l-4 border-yellow-500 pl-4">Location</h4>
                        <div className="flex items-start gap-4 group">
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-yellow-500 border border-white/5 group-hover:bg-yellow-500 group-hover:text-black transition-all mt-1">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Presence</div>
                                <div className="text-zinc-400 text-sm leading-relaxed">
                                    Delhi, Mumbai, Pune, Hyderabad, Bangalore, Kolkata, Goa, and 15+ more cities.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] text-zinc-700 font-black uppercase tracking-[0.2em]">
                        &copy; 2026 Mystery Rooms India. Not affiliated with any official brands.
                    </p>
                    <div className="flex gap-8 text-[10px] text-zinc-700 font-black uppercase tracking-[0.2em]">
                        <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-zinc-400 transition-colors">Safety Guidelines</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
