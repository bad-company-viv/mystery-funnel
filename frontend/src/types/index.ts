
export interface TimeSlot {
    id: string;
    time: string;
    date: string;
    spotsAvailable: number;
    totalSpots: number;
    isFullyBooked: boolean;
    viewingCount?: number;
}

export interface SlotAvailability {
    slotId: string;
    date: string;
    time: string;
    location: string;
    game: string;
    totalCapacity: number;
    bookedSpots: number;
    availableSpots: number;
    viewingCount: number;
    lastUpdated: number;
}

export interface LeadCapture {
    id: string;
    email: string;
    name?: string;
    source: 'exit-intent' | 'save-for-later' | 'notify-me';
    timestamp: number;
    variant: 'A' | 'B';
    pageUrl: string;
}

export interface AnalyticsEvent {
    eventId: string;
    sessionId: string;
    userId?: string;
    eventType: 'pageview' | 'click' | 'scroll' | 'form' | 'exit';
    eventCategory: string;
    eventAction: string;
    eventLabel: string;
    eventValue?: number;
    variant: 'A' | 'B';
    deviceType: 'mobile' | 'tablet' | 'desktop';
    timestamp: number;
}

export interface ABTestVariant {
    variantId: 'A' | 'B';
    headlines: {
        hero: string;
        subHero: string;
        urgency: string;
        finalCTA: string;
    };
    ctaCopy: {
        primary: string;
        secondary: string;
        mobile: string;
    };
    heroLayout: 'centered' | 'split';
    socialProofPlacement: 'above-games' | 'below-games';
}

export interface Game {
    id: string;
    title: string;
    theme: string;
    difficulty: number;
    players: string;
    image: string;
    description: string;
    bookingUrl: string;
    featured: boolean;
}

export interface Testimonial {
    id: string;
    name: string;
    photo: string;
    rating: number;
    text: string;
    game: string;
    date: string;
}

export interface RecentBooking {
    name: string;
    city: string;
    game: string;
    timestamp: number;
}

export interface FAQItem {
    question: string;
    answer: string;
    category: 'booking' | 'experience' | 'safety' | 'payment';
}

export interface Guarantee {
    title: string;
    description: string;
    icon: string;
}
