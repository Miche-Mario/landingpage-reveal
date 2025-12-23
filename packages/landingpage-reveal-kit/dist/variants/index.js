/**
 * Get variant timing configuration
 */
export function getVariantTimings(variant = 'clean') {
    switch (variant) {
        case 'bold':
            return boldTimings;
        case 'cinematic':
            return cinematicTimings;
        default:
            return cleanTimings;
    }
}
/**
 * Clean variant - subtle and smooth
 */
export const cleanTimings = {
    duration: 1,
    stagger: 0.1,
    delay: 0,
    ease: 'power2.out',
};
/**
 * Bold variant - more pronounced
 */
export const boldTimings = {
    duration: 1.2,
    stagger: 0.15,
    delay: 0.1,
    ease: 'power3.out',
};
/**
 * Cinematic variant - dramatic and slow
 */
export const cinematicTimings = {
    duration: 1.5,
    stagger: 0.2,
    delay: 0.2,
    ease: 'power4.out',
};
