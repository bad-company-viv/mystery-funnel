
export const generateSessionId = () => {
    return 'sess_' + Math.random().toString(36).substr(2, 9);
};

const sessionId = generateSessionId();

export const trackEvent = async (event) => {
    const analyticsEvent = {
        ...event,
        sessionId,
        timestamp: Date.now(),
        deviceType: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop',
        pageUrl: window.location.href,
    };

    console.log('Tracking event:', analyticsEvent);

    // Implement async event tracking to avoid performance impact
    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => sendToAnalytics(analyticsEvent));
    } else {
        setTimeout(() => sendToAnalytics(analyticsEvent), 0);
    }
};

const sendToAnalytics = async (event) => {
    try {
        // In a real app, this would be an API call
        // await fetch('/api/analytics', {
        //   method: 'POST',
        //   body: JSON.stringify(event),
        //   headers: { 'Content-Type': 'application/json' }
        // });

        // For now, store in localStorage on failure or for demonstration
        const queue = JSON.parse(localStorage.getItem('analytics_queue') || '[]');
        queue.push(event);
        localStorage.setItem('analytics_queue', JSON.stringify(queue.slice(-100))); // Keep last 100
    } catch (error) {
        console.error('Failed to send analytics:', error);
    }
};

export const trackScrollDepth = () => {
    const depths = [25, 50, 75, 100];
    const tracked = new Set();

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;

        depths.forEach(depth => {
            if (scrollPercent >= depth && !tracked.has(depth)) {
                tracked.add(depth);
                trackEvent({
                    eventType: 'scroll',
                    eventCategory: 'Engagement',
                    eventAction: 'Scroll Depth',
                    eventLabel: `${depth}%`,
                    eventValue: depth
                });
            }
        });
    });
};
