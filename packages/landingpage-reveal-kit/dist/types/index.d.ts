/**
 * Animation style variant types
 */
export type AnimationVariant = 'clean' | 'bold' | 'cinematic';
/**
 * Theme types
 */
export type Theme = 'light' | 'dark';
/**
 * Base configuration for Landing Page Reveal Kit
 */
export interface LandingPageRevealConfig {
    /** Animation style variant */
    variant?: AnimationVariant;
    /** Color theme */
    theme?: Theme;
    /** Respect prefers-reduced-motion */
    reducedMotion?: boolean;
    /** Enable debug mode */
    debug?: boolean;
}
/**
 * Text splitting options
 */
export interface TextSplittingOptions extends LandingPageRevealConfig {
    /** Selectors for elements to split (default: "h1, h2, p, a") */
    selectors?: string;
    /** Split type: lines, words, or chars */
    splitType?: 'lines' | 'words' | 'chars';
    /** Custom class name for split elements */
    linesClass?: string;
    /** Wrap each line in a span */
    wrapLines?: boolean;
}
/**
 * Counter digit creation options
 */
export interface CounterDigitsOptions extends LandingPageRevealConfig {
    /** Counter selector */
    counterSelector?: string;
    /** Starting number */
    startNumber?: number;
    /** Ending number */
    endNumber?: number;
    /** Number of digits to show */
    digitCount?: number;
    /** Offset class for number 1 */
    offsetClass?: string;
}
/**
 * Counter animation options
 */
export interface CounterAnimationOptions extends LandingPageRevealConfig {
    /** Counter duration in seconds */
    duration?: number;
    /** Delay before starting */
    delay?: number;
    /** Ease function */
    ease?: string;
    /** Callback when animation completes */
    onComplete?: () => void;
}
/**
 * Image flip animation options
 */
export interface ImageFlipOptions extends LandingPageRevealConfig {
    /** Image container selector */
    imageSelector?: string;
    /** Flip duration in seconds */
    duration?: number;
    /** Stagger amount between images */
    stagger?: number;
    /** Scale value during animation */
    scale?: number;
    /** Scale in duration */
    scaleInDuration?: number;
    /** Scale out duration */
    scaleOutDuration?: number;
    /** Ease function for flip */
    flipEase?: string;
    /** Ease function for scale in */
    scaleInEase?: string;
    /** Ease function for scale out */
    scaleOutEase?: string;
    /** Animate out class name */
    animateOutClass?: string;
    /** Callback when animation completes */
    onComplete?: () => void;
}
/**
 * Text reveal animation options
 */
export interface TextRevealOptions extends LandingPageRevealConfig {
    /** Selector for text elements */
    selector?: string;
    /** Delay before starting */
    delay?: number;
    /** Duration of animation */
    duration?: number;
    /** Stagger amount between elements */
    stagger?: number;
    /** Ease function */
    ease?: string;
    /** Animation direction */
    direction?: 'up' | 'down';
    /** Callback when animation completes */
    onComplete?: () => void;
}
/**
 * Complete landing page reveal options
 */
export interface LandingRevealOptions extends LandingPageRevealConfig {
    /** Hero background selector */
    heroBgSelector?: string;
    /** Counter options */
    counter?: CounterAnimationOptions;
    /** Image flip options */
    imageFlip?: ImageFlipOptions;
    /** Text splitting options */
    textSplitting?: TextSplittingOptions;
    /** Text reveal options for navigation */
    navText?: TextRevealOptions;
    /** Text reveal options for header */
    headerText?: TextRevealOptions;
    /** Text reveal options for site info */
    siteInfoText?: TextRevealOptions;
    /** Text reveal options for footer */
    footerText?: TextRevealOptions;
    /** Divider animation options */
    divider?: {
        delay?: number;
        duration?: number;
        stagger?: number;
        ease?: string;
    };
    /** Logo animation options */
    logo?: {
        delay?: number;
        duration?: number;
        ease?: string;
    };
    /** Overall delay */
    delay?: number;
    /** Callback when all animations complete */
    onComplete?: () => void;
}
/**
 * Variant timing configuration
 */
export interface VariantTimings {
    /** Base duration */
    duration: number;
    /** Stagger amount */
    stagger: number;
    /** Delay before starting */
    delay: number;
    /** Ease function */
    ease: string;
}
/**
 * GSAP Context type
 */
export interface GSAPContext {
    revert(): void;
    kill(): void;
    data?: Record<string, unknown>;
}
//# sourceMappingURL=index.d.ts.map