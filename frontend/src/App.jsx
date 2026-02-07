import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Clock, Lock, MapPin, Star, Users, ArrowRight,
  Brain, ShieldAlert, Ghost, Search, Play, Phone, Mail
} from 'lucide-react';

import MindfallImg from './assets/city/mindfall.jpg';
import BlackoutImg from './assets/city/blackout.jpg';
import MagicPortalImg from './assets/city/magic_portal.jpg';

import OnlineEscapeExp from './assets/experiences/online-escape.png';
import PrintPlayExp from './assets/experiences/print-play.png';
import LiveStreamExp from './assets/experiences/live-stream.png';
import MysteryCubeExp from './assets/experiences/mystrey-cube.png';
import CityExploreExp from './assets/experiences/city-explore.png';

const missions = [
  {
    id: 1,
    title: "Operation Mindfall",
    theme: "Interactive AR | GPS Based",
    difficulty: 3.5,
    players: "2-8",
    image: MindfallImg,
    icon: <Brain className="w-8 h-8 text-white animate-pulse drop-shadow-[0_0_5px_rgba(0,150,255,0.8)]" />,
    description: "We are W.I.S.E. Spider Technologies has developed a mind control virus. Your mission: Stop SpiderTech by obtaining the antidote. Time is running out – can you save the world?"
  },
  {
    id: 2,
    title: "Blackout",
    theme: "City Emergency",
    difficulty: 4.5,
    players: "2-8",
    image: BlackoutImg,
    icon: <ShieldAlert className="w-8 h-8 text-white drop-shadow-[0_0_5px_rgba(255,0,0,0.8)]" />,
    description: "Hackers have caused a massive blackout. The city is on emergency power. You have 2 hours to stop the hackers, restore power, and prevent a catastrophe."
  },
  {
    id: 3,
    title: "Magic Portal",
    theme: "Fantasy Adventure",
    difficulty: 3,
    players: "2-8",
    image: MagicPortalImg,
    icon: <Star className="w-8 h-8 text-white drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]" />,
    description: "Magic portals connecting our world to a parallel realm have broken. Solve puzzles in enchanted places to re-seal the Magic Portal and save our world."
  }
];

// Animated Section Components
function ConceptSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute -inset-4 bg-yellow-500/20 rounded-2xl blur-xl"></div>
            <img
              src="https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2574&auto=format&fit=crop"
              alt="Team working together"
              className="relative rounded-2xl shadow-2xl border border-zinc-800 w-full aspect-video object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 text-yellow-500 font-bold mb-4">
              <Brain className="w-5 h-5" />
              <span className="tracking-widest uppercase text-sm">The Concept</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">NOT JUST A GAME.<br />IT'S AN EXPERIENCE.</h2>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Imagine being the hero of your own movie. You and your team are locked in a mysterious room with a specific mission.
              Whether it's defusing a bomb, escaping a haunted house, or breaking out of prison, you must use your wits to succeed.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "No physical strength required - just logic.",
                "Perfect for friends, families, and corporate teams.",
                "Immersive sets that transport you to another world."
              ].map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-center gap-3 text-zinc-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-yellow-900/30 flex items-center justify-center border border-yellow-900/50">
                    <ArrowRight className="w-3 h-3 text-yellow-500" />
                  </div>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MissionsSection({ missions }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="missions" className="py-20 bg-zinc-900 border-t border-zinc-800" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">CHOOSE YOUR MISSION</h2>
          <p className="text-zinc-400">From horror to adventure, we have a challenge for every team. Select a room to begin.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {missions.map((mission, index) => (
            <motion.div
              key={mission.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 hover:border-yellow-500/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-yellow-900/20"
            >
              <div className="h-64 w-full relative overflow-hidden group-hover:opacity-100 transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 opacity-90"></div>
                <img
                  src={mission.image}
                  alt={mission.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute top-2 right-2 z-20 bg-yellow-500 text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest shadow-lg border border-yellow-800">
                  Survival Rate: {mission.difficulty === 5 ? '12%' : '25%'}
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3 flex justify-between items-center">
                  <span className="text-xs font-bold px-2 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800 uppercase tracking-wider">
                    {mission.theme}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-yellow-400 transition-colors uppercase italic">{mission.title}</h3>
                <p className="text-zinc-500 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {mission.description}
                </p>

                <div className="flex items-center justify-between text-sm text-zinc-400 mt-auto border-t border-zinc-900 pt-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {mission.players}
                  </div>
                  <div className="flex items-center gap-1">
                    <Brain className="w-4 h-4" />
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`w-1 h-3 skew-x-12 ${i < mission.difficulty ? 'bg-yellow-500' : 'bg-zinc-800'}`} />
                      ))}
                    </div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-zinc-800 hover:bg-yellow-500 text-white font-bold py-2 rounded transition-colors uppercase text-sm tracking-widest">
                  Book Mission
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://mysteryrooms.in/"
            className="inline-flex items-center gap-2 text-yellow-500 hover:text-white border border-yellow-500 hover:bg-yellow-500 px-8 py-3 rounded-full transition-all duration-300 font-bold uppercase tracking-widest text-sm group"
          >
            Explore More Missions
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const steps = [
    { step: "01", title: "Book", desc: "Select your mission & time.", icon: Clock },
    { step: "02", title: "Lock In", desc: "Enter the room. Door locks.", icon: Lock },
    { step: "03", title: "Clues", desc: "Search every corner.", icon: Search },
    { step: "04", title: "Solve", desc: "Crack codes & puzzles.", icon: Brain },
    { step: "05", title: "Escape", desc: "Get out in 60 mins!", icon: Play }
  ];

  return (
    <section className="py-20 bg-zinc-950 relative border-t border-zinc-900" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-5xl font-black text-center mb-16 uppercase tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          How It Works
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
          {steps.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                className="text-center relative group"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-6xl md:text-8xl font-black text-zinc-900 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 select-none transition-colors group-hover:text-zinc-800">
                  {item.step}
                </div>
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-zinc-950 border border-yellow-500/30 flex items-center justify-center mx-auto mb-4 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)] group-hover:shadow-[0_0_25px_rgba(234,179,8,0.5)] transition-all">
                  <Icon className="w-5 h-5 md:w-8 md:h-8" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-1 uppercase tracking-wider">{item.title}</h3>
                <p className="text-zinc-500 text-xs md:text-sm">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OtherExperiencesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      title: "ONLINE ESCAPE GAMES",
      desc: "A Virtual escape room adventure that can be played online with multiple players from different locations.",
      img: OnlineEscapeExp
    },
    {
      title: "PRINT & PLAY MISSIONS",
      desc: "Easy to install and ready to play all-inclusive Escape Room Kits to turn your home into a Mystery Room.",
      img: PrintPlayExp
    },
    {
      title: "LIVE STREAM ADVENTURE",
      desc: "A Technologically enabled Escape Room experience via live feed where you guide your Avatar in actual mission room.",
      img: LiveStreamExp
    },
    {
      title: "MYSTERY CUBES",
      desc: "Adrenaline fueled- Offsite Escape Room set ups which are as realistic as any of our mission rooms.",
      img: MysteryCubeExp
    },
    {
      title: "CITY EXPLORE",
      desc: "Experience The Fun Of Mystery Rooms In The Streets Of Connaught Place.",
      img: CityExploreExp
    }
  ];

  return (
    <section className="py-20 bg-zinc-950 relative border-t border-zinc-900 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="text-4xl md:text-5xl font-black text-center mb-20 text-white uppercase tracking-widest drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          OTHER EXPERIENCES
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 items-start">
          {experiences.map((item, i) => (
            <motion.div
              key={i}
              className="group text-center flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-zinc-800 group-hover:border-yellow-500 transition-all duration-500 overflow-hidden mb-6 shadow-2xl group-hover:shadow-[0_0_30px_rgba(234,179,8,0.3)] group-hover:rotate-6 group-hover:scale-105">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-700 transform scale-110"
                />
              </div>

              <h3 className="text-sm font-black text-white uppercase mb-3 tracking-wider border-b-2 border-transparent group-hover:border-yellow-500 pb-1 transition-all duration-300">
                {item.title}
              </h3>

              <p className="text-zinc-500 text-xs leading-relaxed px-2 group-hover:text-zinc-300 transition-colors duration-300 max-w-[200px]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center relative z-20">
          <a
            href="https://mysteryrooms.in/"
            className="inline-flex items-center gap-2 text-white hover:text-yellow-500 border border-white hover:border-yellow-500 hover:bg-black/50 px-8 py-3 rounded-full transition-all duration-300 font-bold uppercase tracking-widest text-sm group"
          >
            Explore More
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-yellow-500 selection:text-white overflow-x-hidden relative">

      {/* Cinematic Film Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[50] opacity-20 mix-blend-overlay"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}>
      </div>

      {/* Heavy Vignette (Constant) */}
      <div className="fixed inset-0 pointer-events-none z-[40] bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)]"></div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-950/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Mystery Rooms India" className="h-16 md:h-20 w-auto object-contain drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
          </div>

          <button
            onClick={() => window.location.href = 'https://bookings.mysteryrooms.in/'}
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2 rounded-full font-bold text-sm tracking-wide transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(234,179,8,0.4)] animate-pulse-slow">
            BOOK NOW
          </button>
        </div>
      </nav>

      {/* Warning Banner */}
      <div className="fixed top-28 left-0 w-full z-40 bg-yellow-500/10 backdrop-blur-sm border-y border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-widest text-center py-2 px-4 overflow-hidden">
        <span className="animate-pulse flex items-center justify-center gap-2">
          <ShieldAlert className="w-4 h-4" /> Warning: Experience contains jump scares, strobe lights, and high adrenaline.
        </span>
      </div>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-900/40 z-10" />
          {/* Fog Effect Overlay */}
          <div className="absolute inset-0 bg-[url('https://raw.githubusercontent.com/danielstuart14/CSS_FOG_ANIMATION/master/img/fog1.png')] opacity-30 animate-[pulse_10s_ease-in-out_infinite] mix-blend-screen bg-cover bg-center"></div>
          <img
            src="https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2574&auto=format&fit=crop"
            alt="Escape Room Background"
            className="w-full h-full object-cover opacity-50 grayscale contrast-125"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-yellow-500 font-bold tracking-[0.3em] text-sm md:text-base mb-4 block animate-pulse drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]">
              INDIA'S #1 LIVE ESCAPE EXPERIENCE
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-black mb-6 leading-none tracking-tighter text-white drop-shadow-2xl">
              60 <span className="text-yellow-500">MINUTES.</span><br />
              <div className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-zinc-200 to-zinc-600">
                  SURVIVE OR DIE
                </span>
                <span className="absolute top-0 left-0 -z-10 text-yellow-500 blur-sm opacity-50 animate-pulse">
                  SURVIVE OR DIE
                </span>
              </div>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed border-l-2 border-yellow-500 pl-6 text-left">
              This isn't just a game. It's a test of your wits.
              Locked in a room or racing through the city. The clock is ticking.
              <span className="text-white font-bold block mt-2">Will you break out... or break down?</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => window.location.href = 'https://bookings.mysteryrooms.in/'}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 group transition-all">
                Book Your Mission
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => document.getElementById('trailer').scrollIntoView({ behavior: 'smooth' })}
                className="border border-zinc-700 hover:border-white text-zinc-300 hover:text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all">
                <Play className="w-5 h-5" /> Watch Trailer
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-zinc-500 flex flex-col items-center gap-2 cursor-pointer hover:text-yellow-400 transition-colors"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          onClick={() => document.getElementById('trailer').scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs tracking-widest uppercase">Watch Trailer</span>
          <ArrowRight className="w-4 h-4 rotate-90" />
        </motion.div>
      </header>

      {/* Cinematic Trailer Section */}
      <section id="trailer" className="bg-black py-0 relative z-30 border-t border-zinc-900 pointer-events-none select-none overflow-hidden">
        <div className="w-full h-[60vh] md:h-[80vh] relative group overflow-hidden">
          <div className="absolute inset-0 bg-yellow-500/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity z-20 animate-pulse"></div>
          <div className="absolute inset-0 z-40 bg-transparent"></div>

          <iframe
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000 grayscale group-hover:grayscale-0 scale-150"
            src="https://www.youtube.com/embed/-EkTbpZF8mk?autoplay=1&mute=1&loop=1&playlist=-EkTbpZF8mk&controls=0&showinfo=0&rel=0&modestbranding=1&disablekb=1&fs=0&iv_load_policy=3"
            title="Mystery Rooms Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>

          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none z-20"></div>
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-zinc-950 to-transparent pointer-events-none z-20"></div>
        </div>
      </section>

      {/* Stats/Social Proof Bar */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-6 relative z-20">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Locations", value: "20+" },
            { label: "Games Played", value: "500k+" },
            { label: "Avg Rating", value: "4.8/5" },
            { label: "Corporate Clients", value: "300+" },
          ].map((stat, i) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, amount: 0.5 });
            return (
              <motion.div
                key={i}
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-zinc-500 text-xs md:text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Concept Section */}
      <ConceptSection />

      {/* Celebrations Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-zinc-900 border-t border-zinc-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 hover:border-yellow-500/30 transition-colors relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-24 h-24 text-yellow-500" />
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-4 uppercase italic">Birthdays & Kids</h3>
              <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                Specialized games for kids (Age 5+). Cake cutting area, decorations, and return gifts available.
              </p>
              <ul className="space-y-2 mb-8 text-xs text-zinc-500">
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-yellow-500" /> Private Party Area</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-yellow-500" /> Theme Invitations</li>
              </ul>
              <button className="text-yellow-500 font-bold uppercase tracking-wider text-xs hover:text-white transition-colors flex items-center gap-2">
                Plan Party <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 hover:border-yellow-500/30 transition-colors relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="w-24 h-24 text-yellow-500 font-serif italic text-6xl opacity-50">?</div>
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-4 uppercase italic">Proposals</h3>
              <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                Pop the question inside the game. Hide the ring in the final puzzle box.
              </p>
              <ul className="space-y-2 mb-8 text-xs text-zinc-500">
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-yellow-500" /> Hidden Ring Spot</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-yellow-500" /> Custom Clues</li>
              </ul>
              <button className="text-yellow-500 font-bold uppercase tracking-wider text-xs hover:text-white transition-colors flex items-center gap-2">
                Contact Planner <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 hover:border-yellow-500/30 transition-colors relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Users className="w-24 h-24 text-yellow-500" />
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-4 uppercase italic">Corporate</h3>
              <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                Ultimate team building. Evaluate leadership & collaboration under pressure.
              </p>
              <ul className="space-y-2 mb-8 text-xs text-zinc-500">
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-yellow-500" /> Performance Analysis</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-yellow-500" /> Large Groups (50+)</li>
              </ul>
              <button className="text-yellow-500 font-bold uppercase tracking-wider text-xs hover:text-white transition-colors flex items-center gap-2">
                Get Quote <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Missions Grid */}
      <MissionsSection missions={missions} />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* OTHER EXPERIENCES SECTION */}
      <OtherExperiencesSection />

      {/* Corporate / Special Packages */}
      <section className="py-20 bg-yellow-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white uppercase tracking-tight">
            Planning a Corporate Event?
          </h2>
          <p className="text-yellow-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Ditch the boring trust falls. Build real teamwork under pressure with our scientifically designed escape challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-yellow-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors">
              Get Corporate Quote
            </button>
            <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
              Download Brochure
            </button>
          </div>
        </div>
      </section>

      {/* National Presence & Lead Capture Section */}
      <section className="py-20 bg-black relative border-t border-zinc-900 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">Ready to Escape?</div>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-none">
                Book Your Adventure<br />
                <span className="text-yellow-500">In 60 Seconds</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed max-w-md">
                No complicated forms. Pick your game, choose a slot, and you're in.
                Weekend slots fill up fast—don't miss your chance!
              </p>

              <div className="flex gap-6 mb-10">
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center w-24">
                  <Clock className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <div className="text-white font-bold text-sm">60 Min</div>
                  <div className="text-zinc-600 text-[10px] uppercase">Per Game</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center w-24">
                  <Users className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <div className="text-white font-bold text-sm">2-8</div>
                  <div className="text-zinc-600 text-[10px] uppercase">Players</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center w-24">
                  <MapPin className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <div className="text-white font-bold text-sm">20+</div>
                  <div className="text-zinc-600 text-[10px] uppercase">Cities</div>
                </div>
              </div>

              <button
                onClick={() => window.location.href = 'https://bookings.mysteryrooms.in/'}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-5 rounded-full font-black text-xl flex items-center gap-3 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                Book Now - It's Quick! <ArrowRight className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 relative shadow-2xl">
              <div className="absolute top-0 right-0 p-6 flex items-center gap-2 text-yellow-500 text-xs font-bold animate-pulse">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Filling Fast
              </div>
              <h3 className="text-xl font-bold text-white mb-6">Today's Slots</h3>

              <div className="flex gap-2 mb-6">
                <button className="bg-yellow-600 text-white px-4 py-1.5 rounded-full text-xs font-bold">Today</button>
                <button className="bg-zinc-900 text-zinc-500 hover:text-white px-4 py-1.5 rounded-full text-xs font-bold transition-colors">Tomorrow</button>
                <button className="bg-zinc-900 text-zinc-500 hover:text-white px-4 py-1.5 rounded-full text-xs font-bold transition-colors">Weekend</button>
              </div>

              <div className="space-y-3">
                {[
                  { time: "12:00 PM", status: "Available", color: "text-green-500" },
                  { time: "02:00 PM", status: "2 spots left", color: "text-yellow-500" },
                  { time: "04:00 PM", status: "Available", color: "text-green-500" },
                  { time: "06:00 PM", status: "2 spots left", color: "text-yellow-500" },
                  { time: "08:00 PM", status: "Fully Booked", color: "text-zinc-600", disabled: true }
                ].map((slot, i) => (
                  <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${slot.disabled ? 'border-zinc-900 bg-zinc-900/50 opacity-50' : 'border-zinc-800 bg-zinc-900 hover:border-yellow-500/50 cursor-pointer'} transition-all`}>
                    <div className="flex items-center gap-3 text-zinc-300 font-mono text-sm">
                      <Clock className="w-4 h-4 text-zinc-600" /> {slot.time}
                    </div>
                    <div className={`text-xs font-bold uppercase tracking-wider ${slot.color}`}>
                      {slot.status}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 bg-white text-black font-bold py-3 rounded-xl hover:bg-zinc-200 transition-colors">
                See All Available Slots
              </button>
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-10 mt-10">
            <h4 className="text-center text-zinc-500 text-sm font-bold uppercase tracking-[0.2em] mb-8">Expanding Across The Nation</h4>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-zinc-600 text-sm font-medium">
              {["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Gurgaon", "Pune", "Chennai", "Kolkata", "Noida", "Chandigarh", "Ludhiana", "Ahmedabad", "Jaipur", "Lucknow", "Goa", "Indore", "Surat", "Guwahati"].map((city, i) => (
                <span key={i} className="hover:text-yellow-500 transition-colors cursor-default">{city}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-zinc-800 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-12 items-start">
            <div className="flex flex-col gap-6">
              <img src="/images/logo.png" alt="Mystery Rooms India" className="h-24 w-auto object-contain" />
              <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                India's premier real-life escape experience.
                Challenge your intellect and have fun with friends, family, and colleagues.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm text-yellow-500">Contact Us</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li className="flex items-center gap-3">
                  <div className="bg-zinc-800 p-2 rounded-full"><Phone className="w-4 h-4 text-yellow-500" /></div>
                  <div>+91 98990 09999</div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-zinc-800 p-2 rounded-full"><Mail className="w-4 h-4 text-yellow-500" /></div>
                  <div>info@mysteryrooms.in</div>
                </li>
                <li className="flex items-center gap-3 items-start">
                  <div className="bg-zinc-800 p-2 rounded-full mt-1"><MapPin className="w-4 h-4 text-yellow-500" /></div>
                  <div className="leading-relaxed">New Delhi, Mumbai, Pune, Hyderabad, Bangalore, Kolkata, Goa</div>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 text-center text-zinc-600 text-sm">
            &copy; 2026 Mystery Rooms India. All rights reserved. Not affiliated with any official brands mentioned.
          </div>
        </div>
      </footer>
    </div>
  );
}
