/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion() {
    if (typeof window === 'undefined')
        return false;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    return mediaQuery.matches;
}
/**
 * Should animation be disabled based on config?
 */
export function shouldReduceMotion(config) {
    if (config?.reducedMotion !== undefined) {
        return config.reducedMotion;
    }
    return prefersReducedMotion();
}
/**
 * Safe query selector with type guard
 */
export function querySelector(selector, parent = document) {
    return parent.querySelector(selector);
}
/**
 * Safe query selector all with type guard
 */
export function querySelectorAll(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
}
