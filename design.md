# Design Document: Conversion-Optimized Funnel

## Overview

This design transforms the existing Mystery Rooms funnel from an informational website into a high-converting landing page. The design applies proven conversion optimization principles while maintaining the existing technical stack (React, Vite, Tailwind CSS, Framer Motion, Lucide React).

### Key Design Principles

1. **Single Goal Focus**: Every element serves the booking conversion goal
2. **Progressive Disclosure**: Show essential information first, reveal details on demand
3. **Psychological Triggers**: Leverage urgency, scarcity, social proof, and FOMO
4. **Friction Reduction**: Remove obstacles and address objections proactively
5. **Mobile-First Conversion**: Optimize for mobile booking behavior
6. **Performance**: Fast loading to prevent abandonment

### Success Metrics

- Booking conversion rate increase
- Reduced bounce rate
- Increased time on page
- Lead capture rate for non-bookers
- Mobile conversion rate improvement

## Architecture

### High-Level Structure

```
App (Main Container)
├── ConversionTracker (Analytics wrapper)
├── ABTestProvider (Variant management)
├── Header (Sticky navigation with primary CTA)
├── HeroSection (Value prop + urgency + primary CTA)
├── SocialProofBar (Stats + trust indicators)
├── UrgencySection (Real-time slots + scarcity)
├── GamesSection (Top 3 games + "See More" expansion)
├── HowItWorksSection (Simplified 3-step process)
├── SocialProofSection (Testimonials + reviews)
├── FrictionReducerSection (FAQ + guarantees)
├── FinalCTASection (Last conversion opportunity)
├── Footer (Minimal, no leaks)
├── MobileStickyCTA (Mobile-only bottom bar)
├── ExitIntentPopup (Lead capture)
└── WhatsAppButton (Mobile floating action)
```

### Component Hierarchy Changes

**Removed/Consolidated:**
- ConceptSection (redundant, content moved to hero)
- OtherExperiencesSection (traffic leak, removed entirely)
- Celebrations section (moved to FAQ)
- Corporate section (simplified to single CTA)
- Trailer section (moved below fold, optional)

**Added:**
- UrgencySection (real-time slot availability)
- SocialProofSection (testimonials + reviews)
- FrictionReducerSection (FAQ accordion)
- ExitIntentPopup (lead capture)
- MobileStickyCTA (mobile conversion)
- WhatsAppButton (mobile booking)
- ABTestProvider (variant testing)
- ConversionTracker (analytics)

### Data Flow

```
User Interaction → Event Tracking → Analytics
                ↓
         Conversion Action
                ↓
    External Booking System
```

## Components and Interfaces

### 1. ABTestProvider Component

**Purpose**: Manage A/B test variants and ensure consistent user experience.

**Props:**
```typescript
interface ABTestProviderProps {
  children: React.ReactNode;
}
```

**State:**
```typescript
interface ABTestState {
  variant: 'A' | 'B';
  headlines: Record<string, string>;
  ctaCopy: Record<string, string>;
  heroLayout: 'centered' | 'split';
}
```

**Behavior:**
- Determines variant on mount (URL param > cookie > random)
- Stores variant in cookie for session consistency
- Provides variant context to child components
- Logs variant selection for analytics

### 2. ConversionTracker Component

**Purpose**: Track user interactions and conversion events.

**Interface:**
```typescript
interface ConversionEvent {
  eventName: string;
  eventCategory: 'CTA' | 'Scroll' | 'Form' | 'Exit' | 'Mobile';
  eventLabel: string;
  eventValue?: number;
  timestamp: number;
}

interface ConversionTrackerProps {
  children: React.ReactNode;
  trackingId?: string;
}
```

**Tracked Events:**
- CTA clicks (all booking buttons)
- Scroll depth (25%, 50%, 75%, 100%)
- Exit intent triggers
- Lead capture submissions
- Mobile-specific actions (tap-to-call, WhatsApp)
- Time on page milestones

### 3. Header Component (Enhanced)

**Changes from Current:**
- Simplified navigation (remove menu items)
- Enhanced primary CTA with urgency copy
- Sticky behavior on scroll
- Mobile-optimized layout

**Props:**
```typescript
interface HeaderProps {
  variant: 'A' | 'B';
  ctaCopy: string;
  onCTAClick: () => void;
}
```

### 4. HeroSection Component (Redesigned)

**Purpose**: Capture attention and communicate value proposition with urgency.

**Key Elements:**
- Benefit-focused headline (A/B testable)
- Sub-headline with social proof
- Primary CTA with friction-reducing micro-copy
- Urgency indicator (limited slots today)
- Trust badges
- Background video/image (optimized)

**Props:**
```typescript
interface HeroSectionProps {
  variant: 'A' | 'B';
  headline: string;
  subheadline: string;
  ctaCopy: string;
  urgencyMessage: string;
  availableSlots: number;
}
```

**Headline Variants:**
- Variant A: "Escape Reality in 60 Minutes. Book Your Adventure Now."
- Variant B: "India's #1 Escape Room Experience. 500k+ Players Can't Be Wrong."

### 5. UrgencySection Component (New)

**Purpose**: Display real-time slot availability with scarcity indicators.

**Props:**
```typescript
interface TimeSlot {
  time: string;
  date: string;
  spotsAvailable: number;
  totalSpots: number;
  isFullyBooked: boolean;
  viewingCount?: number;
}

interface UrgencySectionProps {
  slots: TimeSlot[];
  selectedDate: string;
  onDateChange: (date: string) => void;
  onSlotSelect: (slot: TimeSlot) => void;
}
```

**Features:**
- Real-time slot updates (polling every 30 seconds)
- Scarcity indicators (< 3 spots: "Only X left!")
- "Filling fast" badges
- "X people viewing" counter
- Date selector (Today, Tomorrow, Weekend)
- Visual urgency (red for low availability)

### 6. GamesSection Component (Optimized)

**Purpose**: Show top 3 games prominently, hide rest behind interaction.

**Changes from Current:**
- Display only 3 games initially
- "See More Games" button reveals additional games
- Simplified game cards (less text, more visual)
- Direct booking CTA on each card
- Remove "Explore More Missions" external link

**Props:**
```typescript
interface Game {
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

interface GamesSectionProps {
  games: Game[];
  onBookGame: (gameId: string) => void;
}
```

**State:**
```typescript
interface GamesSectionState {
  showAllGames: boolean;
}
```

### 7. SocialProofSection Component (New)

**Purpose**: Build trust through testimonials, reviews, and social validation.

**Props:**
```typescript
interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  text: string;
  game: string;
  date: string;
}

interface RecentBooking {
  name: string;
  city: string;
  game: string;
  timestamp: number;
}

interface SocialProofSectionProps {
  testimonials: Testimonial[];
  aggregateRating: number;
  totalReviews: number;
  recentBookings: RecentBooking[];
}
```

**Features:**
- Rotating testimonials carousel
- Aggregate rating display (4.8/5 from 2,500+ reviews)
- Trust badges (verified, secure, award-winning)
- Recent booking notifications (live feed)
- Video testimonials (optional)

### 8. FrictionReducerSection Component (New)

**Purpose**: Address objections and reduce booking hesitation.

**Props:**
```typescript
interface FAQItem {
  question: string;
  answer: string;
  category: 'booking' | 'experience' | 'safety' | 'payment';
}

interface Guarantee {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FrictionReducerSectionProps {
  faqs: FAQItem[];
  guarantees: Guarantee[];
}
```

**Features:**
- FAQ accordion (top 8-10 questions)
- Money-back guarantee badge
- Free cancellation policy (prominent)
- "What to Expect" timeline
- Security badges
- Support options (chat, phone, WhatsApp)

### 9. ExitIntentPopup Component (New)

**Purpose**: Capture leads when users show exit intent.

**Props:**
```typescript
interface ExitIntentPopupProps {
  offer: string;
  onSubmit: (email: string, name?: string) => void;
  onClose: () => void;
}
```

**State:**
```typescript
interface ExitIntentState {
  isVisible: boolean;
  hasBeenShown: boolean;
  email: string;
  name: string;
  isSubmitting: boolean;
}
```

**Behavior:**
- Triggers on mouse movement toward browser top (desktop)
- Triggers on back button press (mobile)
- Shows only once per session
- Respects 24-hour cookie to prevent re-showing
- Offers value exchange (10% discount, game tips, early access)
- Minimal form fields (email only or email + name)

### 10. MobileStickyCTA Component (New)

**Purpose**: Maintain CTA visibility on mobile devices.

**Props:**
```typescript
interface MobileStickyCTAProps {
  ctaCopy: string;
  urgencyMessage?: string;
  onCTAClick: () => void;
}
```

**Behavior:**
- Appears after user scrolls past hero section
- Sticks to bottom of viewport
- Includes urgency message ("3 spots left today!")
- Slides up on scroll down, slides in on scroll up
- Large touch target (minimum 56px height)
- Includes phone icon for tap-to-call

### 11. WhatsAppButton Component (New)

**Purpose**: Provide WhatsApp booking option for mobile users.

**Props:**
```typescript
interface WhatsAppButtonProps {
  phoneNumber: string;
  message: string;
}
```

**Behavior:**
- Floating action button (bottom-right)
- Mobile-only display
- Opens WhatsApp with pre-filled message
- Includes unread badge indicator
- Subtle pulse animation

## Data Models

### Slot Availability Model

```typescript
interface SlotAvailability {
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
```

**Update Mechanism:**
- Poll booking system API every 30 seconds
- Update UI reactively when data changes
- Cache responses for 30 seconds
- Handle API failures gracefully (show cached data)

### Lead Capture Model

```typescript
interface LeadCapture {
  id: string;
  email: string;
  name?: string;
  source: 'exit-intent' | 'save-for-later' | 'notify-me';
  timestamp: number;
  variant: 'A' | 'B';
  pageUrl: string;
}
```

**Storage:**
- Submit to backend API
- Store in localStorage as backup
- Include variant information for analysis

### Analytics Event Model

```typescript
interface AnalyticsEvent {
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
```

### A/B Test Variant Model

```typescript
interface ABTestVariant {
  variantId: 'A' | 'B';
  headlines: {
    hero: string;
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
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Game Display and Progressive Disclosure

*For any* list of games with more than 3 items, the initial render should display exactly 3 games, and activating the "See More" interaction should reveal the remaining games.

**Validates: Requirements 1.2, 1.3**

### Property 2: Slot Availability Display

*For any* list of time slots, each slot should display its availability count when the data is present.

**Validates: Requirements 2.1**

### Property 3: Scarcity Indicator Activation

*For any* time slot with fewer than 3 available spots, the UI should display a scarcity indicator (e.g., "Only X left!", "Filling fast").

**Validates: Requirements 2.2, 2.5**

### Property 4: Countdown Timer Behavior

*For any* countdown timer with a valid end time, the displayed time should decrease by 1 second every second until reaching zero.

**Validates: Requirements 2.3**

### Property 5: Viewing Count Display

*For any* content with viewing count data greater than 0, the UI should display the "X people viewing" indicator.

**Validates: Requirements 2.4**

### Property 6: Mobile Sticky CTA Visibility

*For any* scroll position past the hero section on mobile devices, the sticky CTA bar should be visible.

**Validates: Requirements 3.3, 8.1**

### Property 7: CTA Contrast Ratio

*For any* primary CTA button, the color contrast ratio between text and background should meet or exceed WCAG AA standards (4.5:1 for normal text).

**Validates: Requirements 3.4**

### Property 8: Exit Intent Popup Trigger

*For any* exit intent behavior (mouse movement toward browser top or back button press), the lead capture popup should display if it hasn't been shown in the current session.

**Validates: Requirements 4.1**

### Property 9: Email Submission Confirmation

*For any* valid email submission through the lead capture form, the system should store the email and display a confirmation message.

**Validates: Requirements 4.4**

### Property 10: Exit Intent Popup Suppression

*For any* session where the exit intent popup has been shown or closed, triggering exit intent again should not display the popup (session-level), and closing the popup should prevent it from showing for 24 hours (persistent).

**Validates: Requirements 4.6, 4.7**

### Property 11: Testimonial Data Completeness

*For any* testimonial displayed in the social proof section, it should include a name and photo.

**Validates: Requirements 5.1**

### Property 12: Conditional Content Display

*For any* optional content (video testimonials, recent bookings), the UI should display it when data is available and hide it when data is absent.

**Validates: Requirements 5.5, 5.6**

### Property 13: Link Behavior and Traffic Leak Prevention

*For any* link in the funnel, it should either: (a) be an internal anchor link to a funnel section, (b) point to the booking system URL, or (c) if external, open in a new tab with target="_blank".

**Validates: Requirements 6.2, 6.3, 6.4**

### Property 14: Security Badge Proximity

*For any* payment-related CTA, security badges should be positioned within a reasonable proximity (e.g., within the same container or adjacent section).

**Validates: Requirements 7.5**

### Property 15: Mobile Form Input Optimization

*For any* form input field on mobile devices, it should have appropriate input attributes (inputMode, type, autocomplete) for the data being collected.

**Validates: Requirements 8.4**

### Property 16: Interactive Element Touch Target Size

*For any* interactive element (buttons, links, form inputs) on mobile devices, the touch target size should be at least 44x44 pixels.

**Validates: Requirements 8.5**

### Property 17: A/B Variant Configuration

*For any* A/B testable element (headlines, CTA copy, hero layout, social proof placement), the displayed content or layout should be determined by the active variant configuration.

**Validates: Requirements 9.1, 9.2, 9.3, 9.6**

### Property 18: Variant Selection Consistency

*For any* user session, the A/B test variant should be selected once on initial load and remain consistent throughout the session (idempotent).

**Validates: Requirements 9.4, 9.5**

### Property 19: Analytics Variant Tracking

*For any* analytics event logged, it should include the active A/B test variant identifier.

**Validates: Requirements 9.7**

### Property 20: Hero Text Size Hierarchy

*For any* text elements in the hero section, the primary value proposition should have the largest font size.

**Validates: Requirements 10.2**

### Property 21: Font Family Limitation

*For any* page render, the total number of unique font families used should not exceed 3.

**Validates: Requirements 10.4**

### Property 22: Accessibility Contrast Compliance

*For any* text element, the color contrast ratio between text and background should meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text).

**Validates: Requirements 10.6**

### Property 23: Image Format Optimization

*For any* image element, it should use modern optimized formats (WebP with fallback) or have appropriate optimization attributes.

**Validates: Requirements 10.7**

### Property 24: Analytics Event Tracking

*For any* user interaction (CTA clicks, scroll milestones, form submissions, mobile actions), an analytics event should be fired with appropriate category, action, and label.

**Validates: Requirements 11.1, 11.2, 11.3, 11.5, 11.6**

### Property 25: Image Lazy Loading

*For any* image element positioned below the fold, it should have lazy loading enabled (loading="lazy" attribute or Intersection Observer).

**Validates: Requirements 12.3**

### Property 26: Modern Image Format Usage

*For any* image element, it should use WebP format with appropriate fallbacks for browser compatibility.

**Validates: Requirements 12.5**

## Error Handling

### Slot Availability API Failures

**Scenario**: Booking system API is unavailable or returns errors.

**Handling:**
- Display cached slot data with "Last updated X minutes ago" indicator
- Show generic availability message if no cached data exists
- Retry API calls with exponential backoff (30s, 60s, 120s)
- Provide fallback CTA: "Call to check availability"

### Lead Capture Submission Failures

**Scenario**: Email submission fails due to network or server errors.

**Handling:**
- Store submission in localStorage as backup
- Display user-friendly error message
- Provide retry button
- Offer alternative: "Call us at [phone]" or "WhatsApp us"

### Analytics Tracking Failures

**Scenario**: Analytics service is blocked or unavailable.

**Handling:**
- Fail silently (don't impact user experience)
- Queue events in localStorage
- Attempt to send queued events on next page interaction
- Never block UI rendering for analytics

### A/B Test Variant Loading Failures

**Scenario**: Variant configuration fails to load.

**Handling:**
- Default to variant A (control)
- Log error for monitoring
- Continue with default content
- Don't show broken or missing content

### Image Loading Failures

**Scenario**: Images fail to load due to network issues.

**Handling:**
- Display placeholder with appropriate background color
- Show alt text clearly
- Provide fallback icon or pattern
- Don't break layout with missing images

### Exit Intent Detection Failures

**Scenario**: Exit intent detection doesn't work on certain browsers.

**Handling:**
- Gracefully degrade (no popup shown)
- Provide alternative lead capture (inline form)
- Don't throw JavaScript errors
- Test for browser compatibility before attaching listeners

## Testing Strategy

### Dual Testing Approach

This feature requires both unit tests and property-based tests for comprehensive coverage:

**Unit Tests** focus on:
- Specific examples of component rendering
- Edge cases (empty data, single item, maximum items)
- Error conditions and fallback behavior
- Integration points between components
- Browser compatibility for specific features

**Property-Based Tests** focus on:
- Universal properties that hold for all inputs
- Comprehensive input coverage through randomization
- Invariants that must be maintained
- Behavior consistency across different data sets

Together, these approaches provide comprehensive coverage where unit tests catch concrete bugs and property tests verify general correctness.

### Property-Based Testing Configuration

**Library Selection**: Use `fast-check` for JavaScript/TypeScript property-based testing.

**Test Configuration**:
- Minimum 100 iterations per property test (due to randomization)
- Each property test must reference its design document property
- Tag format: `Feature: conversion-optimized-funnel, Property {number}: {property_text}`

**Example Property Test Structure**:
```typescript
import fc from 'fast-check';

// Feature: conversion-optimized-funnel, Property 1: Game Display and Progressive Disclosure
test('displays exactly 3 games initially when more than 3 exist', () => {
  fc.assert(
    fc.property(
      fc.array(gameArbitrary, { minLength: 4, maxLength: 20 }),
      (games) => {
        const { container } = render(<GamesSection games={games} />);
        const visibleGames = container.querySelectorAll('.game-card:not(.hidden)');
        expect(visibleGames).toHaveLength(3);
      }
    ),
    { numRuns: 100 }
  );
});
```

### Unit Testing Focus Areas

**Component Rendering**:
- Hero section renders with all required elements
- Urgency section displays slot data correctly
- Social proof section shows testimonials
- FAQ accordion expands/collapses correctly
- Exit intent popup appears and dismisses

**Edge Cases**:
- Empty game list handling
- Single game display
- No available slots scenario
- Missing testimonial data
- Invalid email format handling

**Error Conditions**:
- API failure fallbacks
- Network timeout handling
- Invalid data format handling
- Browser compatibility fallbacks

**Mobile-Specific**:
- Sticky CTA appears on scroll
- Tap-to-call links work correctly
- WhatsApp button displays on mobile only
- Touch target sizes meet requirements

### Integration Testing

**User Flows**:
- Complete booking flow (hero CTA → booking system)
- Lead capture flow (exit intent → email submission → confirmation)
- Game exploration flow (view 3 games → see more → select game)
- Mobile booking flow (sticky CTA → tap-to-call → WhatsApp)

**A/B Testing**:
- Variant selection on first visit
- Variant persistence across page interactions
- Variant tracking in analytics events

**Performance**:
- Lighthouse performance score (target: 90+)
- Above-the-fold load time (target: < 1.5s)
- Image lazy loading verification
- No layout shifts during load

### Test Data Generators

**For Property-Based Tests**:
```typescript
// Game data generator
const gameArbitrary = fc.record({
  id: fc.uuid(),
  title: fc.string({ minLength: 5, maxLength: 50 }),
  theme: fc.string({ minLength: 5, maxLength: 30 }),
  difficulty: fc.integer({ min: 1, max: 5 }),
  players: fc.constantFrom('2-4', '2-6', '2-8', '4-8'),
  image: fc.webUrl(),
  description: fc.string({ minLength: 50, maxLength: 200 }),
  featured: fc.boolean()
});

// Time slot generator
const timeSlotArbitrary = fc.record({
  time: fc.constantFrom('10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'),
  date: fc.date({ min: new Date(), max: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }),
  spotsAvailable: fc.integer({ min: 0, max: 8 }),
  totalSpots: fc.constant(8),
  viewingCount: fc.integer({ min: 0, max: 50 })
});

// Testimonial generator
const testimonialArbitrary = fc.record({
  id: fc.uuid(),
  name: fc.fullName(),
  photo: fc.webUrl(),
  rating: fc.integer({ min: 4, max: 5 }),
  text: fc.string({ minLength: 50, maxLength: 200 }),
  game: fc.string({ minLength: 5, maxLength: 50 }),
  date: fc.date({ max: new Date() })
});

// Email generator
const emailArbitrary = fc.emailAddress();
```

### Accessibility Testing

**Automated Tests**:
- Color contrast ratios (WCAG AA compliance)
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- ARIA labels and roles

**Manual Testing**:
- Screen reader testing (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation
- High contrast mode compatibility
- Zoom level testing (up to 200%)

### Performance Testing

**Metrics to Track**:
- First Contentful Paint (FCP) < 1.5s
- Largest Contentful Paint (LCP) < 2.5s
- Cumulative Layout Shift (CLS) < 0.1
- First Input Delay (FID) < 100ms
- Time to Interactive (TTI) < 3.5s

**Tools**:
- Lighthouse CI for automated performance testing
- WebPageTest for real-world performance
- Chrome DevTools Performance panel
- Bundle size analysis (webpack-bundle-analyzer)

### Browser Compatibility Testing

**Target Browsers**:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

**Fallback Testing**:
- Exit intent detection fallbacks
- WebP image fallbacks
- Modern CSS feature fallbacks (grid, flexbox)
- JavaScript feature detection

## Implementation Notes

### Content Reduction Strategy

**Sections to Remove**:
- OtherExperiencesSection (traffic leak)
- Detailed ConceptSection (move key points to hero)
- Verbose celebration cards (consolidate to FAQ)
- Extended corporate section (single CTA only)

**Content to Consolidate**:
- "How It Works" reduced from 5 steps to 3 steps
- Game descriptions shortened to 1-2 sentences
- Footer links reduced to essentials only

### CTA Copy Recommendations

**Primary CTA Variants**:
- Variant A: "Book Your Escape - Limited Slots Today"
- Variant B: "Secure Your Spot Now - Filling Fast"

**Secondary CTA**:
- "Save for Later" (triggers email capture)
- "Check Availability" (scrolls to urgency section)

**Mobile CTA**:
- "Book Now" (sticky bar)
- "Call to Book" (tap-to-call)
- "WhatsApp Us" (floating button)

### Urgency Messaging Examples

**Scarcity Indicators**:
- "Only 2 spots left!"
- "Last chance today"
- "Filling fast - 5 people viewing"
- "Almost sold out"

**Countdown Timer Copy**:
- "Weekend special ends in: [HH:MM:SS]"
- "Limited time offer: [HH:MM:SS] remaining"

### Lead Capture Offer Ideas

**Value Exchange**:
- "Get 10% off your first booking"
- "Unlock exclusive game tips"
- "Early access to new rooms"
- "Free team-building guide"

### FAQ Content Priorities

**Top Questions to Address**:
1. What happens if we don't escape in time?
2. Is it scary? (for kids/families)
3. How many people can play?
4. What's your cancellation policy?
5. Do we need prior experience?
6. Is it safe? (COVID protocols)
7. What should we bring?
8. How do we book for large groups?

### Mobile Optimization Priorities

**Critical Mobile Features**:
1. Sticky CTA bar (highest priority)
2. Tap-to-call button (immediate action)
3. WhatsApp booking (popular in India)
4. Simplified slot selection (mobile picker)
5. One-tap form filling (autocomplete)

### Performance Optimization Checklist

**Image Optimization**:
- Convert all images to WebP with JPEG fallback
- Implement responsive images (srcset)
- Lazy load below-the-fold images
- Use appropriate image dimensions (no oversized images)
- Compress images (target: < 100KB per image)

**Code Optimization**:
- Code split by route/section
- Defer non-critical JavaScript
- Inline critical CSS
- Remove unused CSS (PurgeCSS)
- Minimize third-party scripts

**Loading Strategy**:
- Preload hero image
- Prefetch booking system URL
- Defer analytics scripts
- Async load social proof widgets
- Progressive enhancement approach

## Deployment Considerations

### A/B Testing Rollout

**Phase 1**: 50/50 split between variants
**Phase 2**: Analyze conversion data after 1000 sessions
**Phase 3**: Roll out winning variant to 100%

### Monitoring and Alerts

**Key Metrics to Monitor**:
- Conversion rate (booking clicks / page views)
- Bounce rate
- Time on page
- Lead capture rate
- Mobile vs desktop conversion
- Slot availability API uptime

**Alert Thresholds**:
- Conversion rate drops > 20%
- Bounce rate increases > 30%
- API failure rate > 5%
- Page load time > 3 seconds

### Rollback Plan

**Rollback Triggers**:
- Conversion rate drops significantly
- Critical bugs affecting booking flow
- Performance degradation
- High error rates

**Rollback Process**:
1. Revert to previous version via Git
2. Clear CDN cache
3. Notify stakeholders
4. Investigate issues
5. Fix and redeploy

## Future Enhancements

**Phase 2 Features**:
- Live chat support integration
- Dynamic pricing display
- Personalized game recommendations
- Multi-language support
- Gift card purchase flow
- Loyalty program integration

**Advanced A/B Tests**:
- Hero video vs static image
- Long-form vs short-form copy
- Testimonial carousel vs grid
- Single CTA vs multiple CTAs
- Different urgency messaging styles

**Conversion Optimization**:
- Heatmap analysis integration
- Session recording for UX insights
- Predictive slot recommendations
- Abandoned booking recovery emails
- Retargeting pixel integration
