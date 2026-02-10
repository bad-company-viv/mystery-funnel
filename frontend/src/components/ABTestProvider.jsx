
import React, { createContext, useContext, useState, useEffect } from 'react';

const ABTestContext = createContext(null);

export const variants = {
    A: {
        variantId: 'A',
        headlines: {
            hero: "ESCAPE REALITY IN 60 MINUTES.",
            subHero: "SURVIVE OR DIE",
            urgency: "India's #1 Live Escape Experience",
            finalCTA: "Ready to Escape Reality?"
        },
        ctaCopy: {
            primary: "Book Your Mission",
            secondary: "Watch Trailer",
            mobile: "Book Now"
        },
        heroLayout: 'centered',
        socialProofPlacement: 'below-games'
    },
    B: {
        variantId: 'B',
        headlines: {
            hero: "INDIA'S #1 ESCAPE ROOM.",
            subHero: "500,000+ PLAYERS",
            urgency: "The Ultimate Test of Your Wits",
            finalCTA: "Join the 500k+ Winners"
        },
        ctaCopy: {
            primary: "Secure Your Slot",
            secondary: "See the Experience",
            mobile: "Check Availability"
        },
        heroLayout: 'split',
        socialProofPlacement: 'above-games'
    }
};

export const ABTestProvider = ({ children }) => {
    const [variant, setVariant] = useState('A');

    useEffect(() => {
        // 1. Check URL parameters
        const params = new URLSearchParams(window.location.search);
        const urlVariant = params.get('variant');
        if (urlVariant === 'A' || urlVariant === 'B') {
            setVariant(urlVariant);
            localStorage.setItem('ab_variant', urlVariant);
            return;
        }

        // 2. Check localStorage
        const storedVariant = localStorage.getItem('ab_variant');
        if (storedVariant === 'A' || storedVariant === 'B') {
            setVariant(storedVariant);
            return;
        }

        // 3. Random assignment
        const randomVariant = Math.random() < 0.5 ? 'A' : 'B';
        setVariant(randomVariant);
        localStorage.setItem('ab_variant', randomVariant);
    }, []);

    const value = {
        variant,
        config: variants[variant],
    };

    return (
        <ABTestContext.Provider value={value}>
            {children}
        </ABTestContext.Provider>
    );
};

export const useABTest = () => {
    const context = useContext(ABTestContext);
    if (!context) {
        throw new Error('useABTest must be used within an ABTestProvider');
    }
    return context;
};
