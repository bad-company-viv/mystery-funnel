
import React, { useEffect } from 'react';
import { trackEvent, trackScrollDepth } from '../utils/analytics';
import { useABTest } from './ABTestProvider';

export const ConversionTracker = ({ children }) => {
    const { variant } = useABTest();

    useEffect(() => {
        // Track page view
        trackEvent({
            eventType: 'pageview',
            eventCategory: 'Engagement',
            eventAction: 'View Page',
            eventLabel: 'Home',
            variant
        });

        // Initialize scroll tracking
        trackScrollDepth();

        // Track time milestones
        const milestones = [30, 60, 120, 300]; // seconds
        const timers = milestones.map(time =>
            setTimeout(() => {
                trackEvent({
                    eventType: 'engagement',
                    eventCategory: 'Time',
                    eventAction: 'Time on Page',
                    eventLabel: `${time}s`,
                    eventValue: time,
                    variant
                });
            }, time * 1000)
        );

        return () => {
            timers.forEach(timer => clearTimeout(timer));
        };
    }, [variant]);

    return <>{children}</>;
};
