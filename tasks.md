# Implementation Plan: Conversion-Optimized Funnel

## Overview

This implementation plan transforms the existing Mystery Rooms funnel into a high-converting landing page. The approach follows a systematic progression: foundation setup, core conversion components, optimization features, and testing. Each task builds incrementally to ensure the funnel remains functional throughout development.

## Tasks

- [x] 1. Set up foundation and infrastructure
  - Install fast-check for property-based testing
  - Create TypeScript interfaces for all data models (SlotAvailability, LeadCapture, AnalyticsEvent, ABTestVariant)
  - Set up analytics tracking utilities
  - Configure A/B testing infrastructure
  - _Requirements: 9.4, 11.1_

- [ ]* 1.1 Write property test for A/B variant selection consistency
  - **Property 18: Variant Selection Consistency**
  - **Validates: Requirements 9.4, 9.5**

- [x] 2. Implement A/B testing system
  - [x] 2.1 Create ABTestProvider component with variant selection logic
    - Implement variant determination (URL param > cookie > random)
    - Store variant in cookie for session consistency
    - Provide variant context to child components
    - _Requirements: 9.4, 9.5_

  - [ ]* 2.2 Write property test for A/B variant configuration
    - **Property 17: A/B Variant Configuration**
    - **Validates: Requirements 9.1, 9.2, 9.3, 9.6**

  - [x] 2.3 Create variant configuration object with headlines, CTA copy, and layouts
    - Define variant A (control) content
    - Define variant B (test) content
    - _Requirements: 9.1, 9.2, 9.3, 9.6_

- [x] 3. Implement analytics and conversion tracking
  - [x] 3.1 Create ConversionTracker component wrapper
    - Implement event tracking function
    - Set up scroll depth tracking
    - Add session ID generation
    - _Requirements: 11.1, 11.2, 11.4_

  - [ ]* 3.2 Write property test for analytics event tracking
    - **Property 24: Analytics Event Tracking**
    - **Validates: Requirements 11.1, 11.2, 11.3, 11.5, 11.6**

  - [ ]* 3.3 Write property test for analytics variant tracking
    - **Property 19: Analytics Variant Tracking**
    - **Validates: Requirements 9.7**

  - [x] 3.4 Implement async event tracking to avoid performance impact
    - Use requestIdleCallback or setTimeout for deferred tracking
    - Queue events in localStorage on failure
    - _Requirements: 11.7_

- [x] 4. Optimize and redesign HeroSection component
  - [x] 4.1 Redesign hero with conversion-focused layout
    - Implement benefit-focused headline from variant config
    - Add urgency message ("Limited slots today")
    - Position primary CTA prominently
    - Add trust badges below CTA
    - Include friction-reducing micro-copy
    - _Requirements: 3.2, 3.7, 5.3_

  - [ ]* 4.2 Write property test for hero text size hierarchy
    - **Property 20: Hero Text Size Hierarchy**
    - **Validates: Requirements 10.2**

  - [ ]* 4.3 Write property test for CTA contrast ratio
    - **Property 7: CTA Contrast Ratio**
    - **Validates: Requirements 3.4**

  - [x] 4.4 Add analytics tracking to hero CTA
    - Track CTA clicks with appropriate labels
    - _Requirements: 11.1_

- [x] 5. Create UrgencySection component with real-time slot availability
  - [x] 5.1 Implement UrgencySection component structure
    - Create date selector (Today, Tomorrow, Weekend)
    - Build slot display grid
    - Add slot selection handlers
    - _Requirements: 2.1_

  - [ ]* 5.2 Write property test for slot availability display
    - **Property 2: Slot Availability Display**
    - **Validates: Requirements 2.1**

  - [ ]* 5.3 Write property test for scarcity indicator activation
    - **Property 3: Scarcity Indicator Activation**
    - **Validates: Requirements 2.2, 2.5**

  - [ ]* 5.4 Write property test for viewing count display
    - **Property 5: Viewing Count Display**
    - **Validates: Requirements 2.4**

  - [x] 5.5 Implement slot polling mechanism
    - Poll booking API every 30 seconds
    - Update UI reactively on data changes
    - Cache responses for 30 seconds
    - Handle API failures with cached data fallback
    - _Requirements: 2.6_

  - [x] 5.6 Add countdown timer for limited-time offers
    - Implement countdown logic
    - Update display every second
    - _Requirements: 2.3_

  - [ ]* 5.7 Write property test for countdown timer behavior
    - **Property 4: Countdown Timer Behavior**
    - **Validates: Requirements 2.3**

- [ ] 6. Checkpoint - Ensure core conversion elements work
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Optimize GamesSection component for reduced cognitive load
  - [x] 7.1 Refactor GamesSection to show only top 3 games initially
    - Filter games to show featured: true first
    - Limit initial display to 3 games
    - Add "See More Games" button
    - Implement expand/collapse state
    - _Requirements: 1.2, 1.3_

  - [ ]* 7.2 Write property test for game display and progressive disclosure
    - **Property 1: Game Display and Progressive Disclosure**
    - **Validates: Requirements 1.2, 1.3**

  - [x] 7.3 Simplify game card content
    - Reduce description to 1-2 sentences
    - Emphasize booking CTA
    - Remove "Explore More Missions" external link
    - _Requirements: 1.6, 6.1_

  - [x] 7.4 Add analytics tracking to game booking CTAs
    - Track which games users click
    - _Requirements: 11.1_

- [x] 8. Create SocialProofSection component
  - [x] 8.1 Implement testimonials carousel
    - Create testimonial card component
    - Implement carousel navigation
    - Add auto-rotation
    - _Requirements: 5.1_

  - [ ]* 8.2 Write property test for testimonial data completeness
    - **Property 11: Testimonial Data Completeness**
    - **Validates: Requirements 5.1**

  - [x] 8.3 Add aggregate rating display
    - Show rating number and star visualization
    - Display total review count
    - _Requirements: 5.2_

  - [x] 8.4 Implement recent booking activity feed
    - Create live feed component
    - Show "X from Y just booked Z" messages
    - Rotate through recent bookings
    - _Requirements: 5.6_

  - [ ]* 8.5 Write property test for conditional content display
    - **Property 12: Conditional Content Display**
    - **Validates: Requirements 5.5, 5.6**

  - [x] 8.6 Add trust badges section
    - Display security, verification, and award badges
    - _Requirements: 5.3_

- [x] 9. Create FrictionReducerSection component
  - [x] 9.1 Implement FAQ accordion
    - Create accordion component with expand/collapse
    - Add top 8-10 FAQ items
    - Implement smooth animations
    - _Requirements: 7.1_

  - [x] 9.2 Add guarantee badges
    - Money-back guarantee
    - Free cancellation policy
    - Security badges near payment CTAs
    - _Requirements: 7.2, 7.3, 7.5_

  - [ ]* 9.3 Write property test for security badge proximity
    - **Property 14: Security Badge Proximity**
    - **Validates: Requirements 7.5**

  - [x] 9.4 Add "What to Expect" timeline
    - Create visual timeline of experience
    - _Requirements: 7.4_

  - [x] 9.5 Add support contact options
    - Phone, email, WhatsApp links
    - _Requirements: 7.7_

- [x] 10. Implement ExitIntentPopup component for lead capture
  - [x] 10.1 Create ExitIntentPopup component structure
    - Build popup modal with overlay
    - Create email capture form
    - Add value proposition (discount offer)
    - Implement close button
    - _Requirements: 4.1, 4.2, 4.3_

  - [x] 10.2 Implement exit intent detection
    - Detect mouse movement toward browser top (desktop)
    - Detect back button press (mobile)
    - _Requirements: 4.1_

  - [ ]* 10.3 Write property test for exit intent popup trigger
    - **Property 8: Exit Intent Popup Trigger**
    - **Validates: Requirements 4.1**

  - [x] 10.4 Implement popup suppression logic
    - Track if shown in session (sessionStorage)
    - Set 24-hour cookie on close
    - Check before displaying
    - _Requirements: 4.6, 4.7_

  - [ ]* 10.5 Write property test for exit intent popup suppression
    - **Property 10: Exit Intent Popup Suppression**
    - **Validates: Requirements 4.6, 4.7**

  - [x] 10.6 Implement email submission handler
    - Validate email format
    - Submit to backend API
    - Store in localStorage as backup
    - Display confirmation message
    - _Requirements: 4.4_

  - [ ]* 10.7 Write property test for email submission confirmation
    - **Property 9: Email Submission Confirmation**
    - **Validates: Requirements 4.4**

  - [x] 10.8 Add analytics tracking for popup events
    - Track popup displays
    - Track email submissions
    - Track popup closes
    - _Requirements: 11.3_

- [x] 11. Checkpoint - Ensure lead capture and social proof work
  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Implement mobile-specific conversion features
  - [x] 12.1 Create MobileStickyCTA component
    - Build sticky bottom bar
    - Add scroll detection to show/hide
    - Include urgency message
    - Add large touch target CTA
    - _Requirements: 3.3, 8.1_

  - [ ]* 12.2 Write property test for mobile sticky CTA visibility
    - **Property 6: Mobile Sticky CTA Visibility**
    - **Validates: Requirements 3.3, 8.1**

  - [x] 12.3 Create WhatsAppButton floating action button
    - Build floating button component
    - Add WhatsApp link with pre-filled message
    - Show only on mobile devices
    - Add pulse animation
    - _Requirements: 8.3_

  - [x] 12.4 Add tap-to-call button in header
    - Create tel: link button
    - Show prominently on mobile
    - _Requirements: 8.2_

  - [x] 12.5 Optimize form inputs for mobile
    - Add appropriate inputMode attributes
    - Set correct input types
    - Enable autocomplete
    - _Requirements: 8.4_

  - [ ]* 12.6 Write property test for mobile form input optimization
    - **Property 15: Mobile Form Input Optimization**
    - **Validates: Requirements 8.4**

  - [x] 12.7 Ensure interactive elements meet touch target size requirements
    - Audit all buttons, links, and inputs
    - Ensure minimum 44x44px touch targets
    - _Requirements: 8.5_

  - [ ]* 12.8 Write property test for interactive element touch target size
    - **Property 16: Interactive Element Touch Target Size**
    - **Validates: Requirements 8.5**

  - [x] 12.9 Add analytics tracking for mobile-specific interactions
    - Track tap-to-call clicks
    - Track WhatsApp button clicks
    - Track sticky CTA interactions
    - _Requirements: 11.6_

- [x] 13. Eliminate traffic leaks and optimize navigation
  - [x] 13.1 Remove OtherExperiencesSection component
    - Delete component file
    - Remove from App.jsx
    - _Requirements: 6.6_

  - [x] 13.2 Remove all "Explore More" external links
    - Remove from MissionsSection
    - Remove from other sections
    - _Requirements: 6.1, 6.6_

  - [x] 13.3 Convert navigation links to internal anchors
    - Replace external links with anchor links
    - Ensure smooth scrolling
    - _Requirements: 6.2_

  - [ ]* 13.4 Write property test for link behavior and traffic leak prevention
    - **Property 13: Link Behavior and Traffic Leak Prevention**
    - **Validates: Requirements 6.2, 6.3, 6.4**

  - [x] 13.5 Consolidate all booking CTAs to point to booking system
    - Audit all CTAs
    - Ensure consistent booking URL
    - _Requirements: 6.4_

  - [x] 13.6 Simplify footer to remove non-conversion links
    - Keep only essential contact info
    - Remove external navigation
    - _Requirements: 6.5_

- [x] 14. Optimize visual hierarchy and accessibility
  - [x] 14.1 Audit and limit font families to maximum 3
    - Review all font-family declarations
    - Consolidate to 2-3 typefaces
    - _Requirements: 10.4_

  - [ ]* 14.2 Write property test for font family limitation
    - **Property 21: Font Family Limitation**
    - **Validates: Requirements 10.4**

  - [x] 14.3 Ensure WCAG AA contrast compliance for all text
    - Audit all text/background combinations
    - Fix any contrast issues
    - _Requirements: 10.6_

  - [ ]* 14.4 Write property test for accessibility contrast compliance
    - **Property 22: Accessibility Contrast Compliance**
    - **Validates: Requirements 10.6**

  - [x] 14.5 Optimize visual hierarchy with size, color, and spacing
    - Ensure primary elements stand out
    - Use whitespace effectively
    - Create clear section separation
    - _Requirements: 10.1, 10.3, 10.5_

- [x] 15. Implement performance optimizations
  - [x] 15.1 Convert images to WebP format with fallbacks
    - Convert all JPG/PNG to WebP
    - Implement picture element with fallbacks
    - _Requirements: 12.5_

  - [ ]* 15.2 Write property test for modern image format usage
    - **Property 26: Modern Image Format Usage**
    - **Validates: Requirements 12.5**

  - [x] 15.3 Implement lazy loading for below-the-fold images
    - Add loading="lazy" to appropriate images
    - Test lazy loading behavior
    - _Requirements: 12.3_

  - [ ]* 15.4 Write property test for image lazy loading
    - **Property 25: Image Lazy Loading**
    - **Validates: Requirements 12.3**

  - [x] 15.5 Optimize image sizes and compression
    - Resize images to appropriate dimensions
    - Compress to target < 100KB per image
    - _Requirements: 10.7_

  - [ ]* 15.6 Write property test for image format optimization
    - **Property 23: Image Format Optimization**
    - **Validates: Requirements 10.7**

  - [x] 15.7 Implement code splitting for sections
    - Split large components into lazy-loaded chunks
    - Use React.lazy and Suspense
    - _Requirements: 12.4_

  - [x] 15.8 Defer non-critical JavaScript
    - Move analytics to async/defer
    - Delay non-essential features
    - _Requirements: 11.7_

- [x] 16. Content reduction and consolidation
  - [x] 16.1 Remove or consolidate ConceptSection
    - Move key points to hero section
    - Delete redundant content
    - _Requirements: 1.5_

  - [x] 16.2 Simplify HowItWorksSection from 5 steps to 3 steps
    - Consolidate steps
    - Focus on essential information
    - _Requirements: 1.5_

  - [x] 16.3 Reduce celebration cards section
    - Consolidate to FAQ or remove
    - Keep only essential information
    - _Requirements: 1.5_

  - [x] 16.4 Simplify corporate section to single CTA
    - Remove verbose content
    - Keep one clear CTA
    - _Requirements: 1.5_

  - [x] 16.5 Verify 30-40% content reduction achieved
    - Compare word count before/after
    - Ensure clarity maintained
    - _Requirements: 1.1_

- [x] 17. Checkpoint - Ensure optimization and content reduction complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 18. Integration and final wiring
  - [x] 18.1 Wire all components together in App.jsx
    - Import and arrange all new components
    - Remove old components
    - Ensure proper component order
    - _Requirements: All_

  - [x] 18.2 Connect analytics tracking throughout the app
    - Ensure all CTAs fire analytics events
    - Verify scroll tracking works
    - Test form submission tracking
    - _Requirements: 11.1, 11.2, 11.3, 11.5_

  - [x] 18.3 Implement error handling and fallbacks
    - Add API failure handling for slot availability
    - Add email submission error handling
    - Add image loading fallbacks
    - Add exit intent detection fallbacks
    - _Requirements: Error Handling section_

  - [x] 18.4 Test A/B variant switching
    - Verify variant A displays correctly
    - Verify variant B displays correctly
    - Test variant persistence across interactions
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

- [ ]* 19. Write integration tests for complete user flows
  - Test complete booking flow (hero CTA → booking system)
  - Test lead capture flow (exit intent → email → confirmation)
  - Test game exploration flow (view 3 → see more → select)
  - Test mobile booking flow (sticky CTA → tap-to-call → WhatsApp)
  - _Requirements: All_

- [ ]* 20. Run performance tests and optimize
  - Run Lighthouse audit (target: 90+ mobile score)
  - Measure above-the-fold load time (target: < 1.5s)
  - Check for layout shifts (CLS < 0.1)
  - Optimize any performance bottlenecks
  - _Requirements: 12.1, 12.2, 12.7_

- [ ]* 21. Run accessibility audit
  - Test with screen readers (NVDA, VoiceOver)
  - Test keyboard-only navigation
  - Verify ARIA labels and roles
  - Test at 200% zoom level
  - _Requirements: 10.6_

- [ ]* 22. Cross-browser compatibility testing
  - Test on Chrome, Firefox, Safari, Edge
  - Test on mobile Safari and Chrome Mobile
  - Verify fallbacks work correctly
  - Fix any browser-specific issues
  - _Requirements: All_

- [ ] 23. Final checkpoint - Complete testing and verification
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties with 100+ iterations
- Unit tests validate specific examples, edge cases, and error conditions
- The implementation maintains the existing React/Vite/Tailwind/Framer Motion stack
- All conversion optimization features are built incrementally to maintain a working funnel throughout development
