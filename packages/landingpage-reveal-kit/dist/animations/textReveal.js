import gsap from 'gsap';
import { mergeConfig } from '../core/config';
import { shouldReduceMotion, querySelectorAll } from '../core/utils';
/**
 * Animate text reveal
 */
export function createTextReveal(container = document, options) {
    const config = mergeConfig(options);
    // Reduced motion: show text immediately
    if (shouldReduceMotion(config)) {
        const selector = options?.selector || '.line span';
        const spans = querySelectorAll(selector, container);
        spans.forEach((span) => {
            span.style.transform = 'translateY(0%)';
        });
        options?.onComplete?.();
        return {
            revert: () => {
                spans.forEach((span) => {
                    span.style.transform = '';
                });
            },
            kill: () => { },
        };
    }
    const selector = options?.selector || '.line span';
    const spans = querySelectorAll(selector, container);
    const delay = options?.delay ?? 0;
    const duration = options?.duration ?? 1;
    const stagger = options?.stagger ?? 0.1;
    const ease = options?.ease || 'power4.out';
    const direction = options?.direction || 'up';
    // Set initial position
    const initialY = direction === 'up' ? '125%' : '-125%';
    gsap.set(spans, { y: initialY });
    const ctx = gsap.context(() => {
        gsap.to(spans, {
            y: '0%',
            duration,
            delay,
            stagger,
            ease,
            onComplete: options?.onComplete,
        });
    }, container);
    return ctx;
}
