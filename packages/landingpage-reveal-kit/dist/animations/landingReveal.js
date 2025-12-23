import gsap from 'gsap';
import { mergeConfig } from '../core/config';
import { shouldReduceMotion, querySelector, querySelectorAll } from '../core/utils';
import { setupTextSplitting } from './textSplitting';
import { createCounterDigits, animateCounter } from './counter';
import { animateImages } from './imageFlip';
/**
 * Create complete landing page reveal animation
 */
export async function createLandingReveal(container = document, options) {
    const config = mergeConfig(options);
    // Setup text splitting first
    await setupTextSplitting(container, options?.textSplitting);
    // Create counter digits
    const counter1 = querySelector('.counter-1', container);
    const counter2 = querySelector('.counter-2', container);
    const counter3 = querySelector('.counter-3', container);
    if (counter1)
        createCounterDigits(counter1, { startNumber: 0, endNumber: 1, offsetClass: 'num1offset1' });
    if (counter2)
        createCounterDigits(counter2, { startNumber: 0, endNumber: 10, offsetClass: 'num1offset2' });
    if (counter3)
        createCounterDigits(counter3, { startNumber: 0, endNumber: 30 });
    // Reduced motion: skip to final state
    if (shouldReduceMotion(config)) {
        const heroBg = querySelector(options?.heroBgSelector || '.hero-bg', container);
        const images = querySelectorAll(options?.imageFlip?.imageSelector || '.img', container);
        const counters = querySelectorAll('.counter', container);
        const dividers = querySelectorAll('.divider', container);
        const logo = querySelector('.logo', container);
        const textSpans = querySelectorAll('.line span', container);
        if (heroBg)
            heroBg.style.transform = 'scaleY(1)';
        images.forEach((img) => {
            img.classList.add(options?.imageFlip?.animateOutClass || 'animate-out');
            img.style.transform = 'scale(1)';
        });
        counters.forEach((counter) => {
            counter.style.opacity = '0';
        });
        dividers.forEach((divider) => {
            divider.style.transform = divider.classList.contains('sidebar') ? 'scaleY(1)' : 'scaleX(1)';
        });
        if (logo)
            logo.style.transform = 'scale(1)';
        textSpans.forEach((span) => {
            span.style.transform = 'translateY(0%)';
        });
        options?.onComplete?.();
        return {
            revert: () => { },
            kill: () => { },
        };
    }
    const ctx = gsap.context(() => {
        const mainTimeline = gsap.timeline({
            onComplete: options?.onComplete,
        });
        // Animate counters
        if (counter3) {
            animateCounter(counter3, {
                duration: options?.counter?.duration ?? 2.5,
                ...options?.counter,
            });
        }
        if (counter2) {
            animateCounter(counter2, {
                duration: options?.counter?.duration ?? 3,
                ...options?.counter,
            });
        }
        if (counter1) {
            animateCounter(counter1, {
                duration: options?.counter?.duration ?? 2,
                delay: options?.counter?.delay ?? 1.5,
                ...options?.counter,
            });
        }
        // Hero background reveal
        const heroBg = querySelector(options?.heroBgSelector || '.hero-bg', container);
        if (heroBg) {
            mainTimeline.to(heroBg, {
                scaleY: '100%',
                duration: 3,
                ease: 'power2.inOut',
                delay: 0.25,
            });
        }
        // Images scale in
        const images = querySelectorAll(options?.imageFlip?.imageSelector || '.img', container);
        if (images.length > 0) {
            gsap.set(images, { scale: 0 });
            mainTimeline.to(images, {
                scale: 1,
                duration: 1,
                stagger: 0.125,
                ease: 'power3.out',
            }, '<');
        }
        // Counter fade out and image flip
        const counters = querySelectorAll('.counter', container);
        if (counters.length > 0) {
            // Start image flip animation
            animateImages(container, options?.imageFlip).catch((error) => {
                if (config.debug) {
                    console.error('[Landing Reveal] Image flip error:', error);
                }
            });
            mainTimeline.to(counters, {
                opacity: 0,
                duration: 0.3,
                ease: 'power3.out',
                delay: 0.3,
            }, '>');
        }
        // Sidebar divider
        const sidebarDivider = querySelector('.sidebar .divider', container);
        if (sidebarDivider) {
            mainTimeline.to(sidebarDivider, {
                scaleY: '100%',
                duration: options?.divider?.duration ?? 1,
                ease: 'power3.inOut',
                delay: options?.divider?.delay ?? 1.25,
            }, '>');
        }
        // Nav and site-info dividers
        const navDivider = querySelector('nav .divider', container);
        const siteInfoDivider = querySelector('.site-info .divider', container);
        if (navDivider || siteInfoDivider) {
            mainTimeline.to([navDivider, siteInfoDivider].filter(Boolean), {
                scaleX: '100%',
                duration: options?.divider?.duration ?? 1,
                stagger: options?.divider?.stagger ?? 0.5,
                ease: 'power3.inOut',
            }, '<');
        }
        // Logo scale
        const logo = querySelector('.logo', container);
        if (logo) {
            mainTimeline.to(logo, {
                scale: 1,
                duration: options?.logo?.duration ?? 1,
                ease: 'power4.inOut',
            }, '<');
        }
        // Navigation text reveal
        const navTextSpans = querySelectorAll('.logo-name a span, .links a span, .links p span, .cta a span', container);
        if (navTextSpans.length > 0) {
            mainTimeline.to(navTextSpans, {
                y: '0%',
                duration: options?.navText?.duration ?? 1,
                stagger: options?.navText?.stagger ?? 0.1,
                ease: options?.navText?.ease || 'power4.out',
                delay: options?.navText?.delay ?? 0.5,
            }, '<');
        }
        // Header, site-info, and footer text reveal
        const headerSpans = querySelectorAll('.header span', container);
        const siteInfoSpans = querySelectorAll('.site-info span', container);
        const footerSpans = querySelectorAll('.hero-footer span', container);
        const allTextSpans = [...headerSpans, ...siteInfoSpans, ...footerSpans];
        if (allTextSpans.length > 0) {
            mainTimeline.to(allTextSpans, {
                y: '0%',
                duration: options?.headerText?.duration ?? 1,
                stagger: options?.headerText?.stagger ?? 0.1,
                ease: options?.headerText?.ease || 'power4.out',
            }, '<');
        }
    }, container);
    return ctx;
}
