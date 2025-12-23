import gsap from 'gsap';
import { mergeConfig } from '../core/config';
import { shouldReduceMotion } from '../core/utils';
/**
 * Create counter digits dynamically
 */
export function createCounterDigits(counterElement, options) {
    const startNumber = options?.startNumber ?? 0;
    const endNumber = options?.endNumber ?? 100;
    const offsetClass = options?.offsetClass;
    // Clear existing content
    counterElement.innerHTML = '';
    // Create digits from startNumber to endNumber
    for (let i = startNumber; i <= endNumber; i++) {
        const numDiv = document.createElement('div');
        numDiv.className = 'num';
        // Add offset class for number 1 if specified
        if (i === 1 && offsetClass) {
            numDiv.classList.add(offsetClass);
        }
        // For numbers > 9, show modulo 10 (for rolling effect)
        numDiv.textContent = (i > 9 ? i % 10 : i).toString();
        counterElement.appendChild(numDiv);
    }
    // Add final 0 for smooth loop (only if endNumber > 9)
    if (endNumber > 9) {
        const finalNum = document.createElement('div');
        finalNum.className = 'num';
        finalNum.textContent = '0';
        counterElement.appendChild(finalNum);
    }
}
/**
 * Animate counter
 */
export function animateCounter(counterElement, options) {
    const config = mergeConfig(options);
    // Reduced motion: show final position immediately
    if (shouldReduceMotion(config)) {
        const numHeight = counterElement.querySelector('.num')?.clientHeight || 0;
        const totalDistance = (counterElement.querySelectorAll('.num').length - 1) * numHeight;
        counterElement.style.transform = `translateY(-${totalDistance}px)`;
        options?.onComplete?.();
        return {
            revert: () => {
                counterElement.style.transform = '';
            },
            kill: () => { },
        };
    }
    const numHeight = counterElement.querySelector('.num')?.clientHeight || 0;
    const totalDistance = (counterElement.querySelectorAll('.num').length - 1) * numHeight;
    const duration = options?.duration ?? 2.5;
    const delay = options?.delay ?? 0;
    const ease = options?.ease || 'power2.inOut';
    const ctx = gsap.context(() => {
        gsap.to(counterElement, {
            y: -totalDistance,
            duration,
            delay,
            ease,
            onComplete: options?.onComplete,
        });
    }, counterElement);
    return ctx;
}
