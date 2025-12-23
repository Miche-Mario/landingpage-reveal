/**
 * @launchwithmario/landingpage-reveal-kit
 * Framework-agnostic landing page reveal animation kit
 *
 * @version 1.0.0
 * @license MIT
 */
export { setGlobalConfig, getGlobalConfig, mergeConfig, applyTheme, } from './core/config';
export { initGSAPKit, registerPlugins, arePluginsRegistered, } from './core/registry';
export { prefersReducedMotion, shouldReduceMotion, querySelector, querySelectorAll, } from './core/utils';
export { setupTextSplitting } from './animations/textSplitting';
export { createCounterDigits, animateCounter } from './animations/counter';
export { animateImages } from './animations/imageFlip';
export { createTextReveal } from './animations/textReveal';
export { createLandingReveal } from './animations/landingReveal';
export { getVariantTimings, cleanTimings, boldTimings, cinematicTimings, } from './variants';
export type { AnimationVariant, Theme, LandingPageRevealConfig, TextSplittingOptions, CounterDigitsOptions, CounterAnimationOptions, ImageFlipOptions, TextRevealOptions, LandingRevealOptions, VariantTimings, GSAPContext, } from './types';
//# sourceMappingURL=index.d.ts.map