import type { LandingPageRevealConfig } from '../types';
/**
 * Check if user prefers reduced motion
 */
export declare function prefersReducedMotion(): boolean;
/**
 * Should animation be disabled based on config?
 */
export declare function shouldReduceMotion(config?: LandingPageRevealConfig): boolean;
/**
 * Safe query selector with type guard
 */
export declare function querySelector<T extends Element = Element>(selector: string, parent?: Document | Element): T | null;
/**
 * Safe query selector all with type guard
 */
export declare function querySelectorAll<T extends Element = Element>(selector: string, parent?: Document | Element): T[];
//# sourceMappingURL=utils.d.ts.map