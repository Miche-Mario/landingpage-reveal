import gsap from 'gsap';
import { mergeConfig } from '../core/config';
import { shouldReduceMotion, querySelectorAll } from '../core/utils';
import { initGSAPKit } from '../core/registry';
/**
 * Animate images with Flip plugin
 */
export async function animateImages(container = document, options) {
    const config = mergeConfig(options);
    // Reduced motion: skip animation
    if (shouldReduceMotion(config)) {
        const imageSelector = options?.imageSelector || '.img';
        const images = querySelectorAll(imageSelector, container);
        images.forEach((img) => {
            img.classList.add(options?.animateOutClass || 'animate-out');
        });
        options?.onComplete?.();
        return {
            revert: () => { },
            kill: () => { },
        };
    }
    await initGSAPKit();
    const { Flip } = await import('gsap/Flip');
    const imageSelector = options?.imageSelector || '.img';
    const images = querySelectorAll(imageSelector, container);
    const animateOutClass = options?.animateOutClass || 'animate-out';
    const duration = options?.duration ?? 1;
    const stagger = options?.stagger ?? 0.1;
    const scale = options?.scale ?? 2.5;
    const scaleInDuration = options?.scaleInDuration ?? 0.45;
    const scaleOutDuration = options?.scaleOutDuration ?? 0.45;
    const flipEase = options?.flipEase || 'power3.inOut';
    const scaleInEase = options?.scaleInEase || 'power3.in';
    const scaleOutEase = options?.scaleOutEase || 'power3.out';
    // Remove animate-out class from all images
    images.forEach((img) => {
        img.classList.remove(animateOutClass);
    });
    // Get initial state
    const state = Flip.getState(images);
    // Add animate-out class to all images
    images.forEach((img) => {
        img.classList.add(animateOutClass);
    });
    const ctx = gsap.context(() => {
        const mainTimeline = gsap.timeline({
            onComplete: options?.onComplete,
        });
        // Flip animation
        mainTimeline.add(Flip.from(state, {
            duration,
            stagger,
            ease: flipEase,
        }));
        // Scale animations for each image
        images.forEach((img, index) => {
            const scaleTimeline = gsap.timeline();
            scaleTimeline
                .to(img, {
                scale,
                duration: scaleInDuration,
                ease: scaleInEase,
            }, 0.025)
                .to(img, {
                scale: 1,
                duration: scaleOutDuration,
                ease: scaleOutEase,
            }, 0.5);
            mainTimeline.add(scaleTimeline, index * stagger);
        });
    }, container);
    return ctx;
}
