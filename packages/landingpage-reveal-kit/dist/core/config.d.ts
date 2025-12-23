import type { LandingPageRevealConfig } from '../types';
/**
 * Default configuration for Landing Page Reveal Kit
 */
export declare const defaultConfig: Required<LandingPageRevealConfig>;
/**
 * Set global configuration
 */
export declare function setGlobalConfig(config: Partial<LandingPageRevealConfig>): void;
/**
 * Get current global configuration
 */
export declare function getGlobalConfig(): Required<LandingPageRevealConfig>;
/**
 * Merge global config with local options
 */
export declare function mergeConfig<T extends LandingPageRevealConfig>(options?: Partial<T>): Required<LandingPageRevealConfig> & T;
/**
 * CSS custom properties for theming
 */
export declare const cssVariables: {
    light: {
        '--lwm-bg': string;
        '--lwm-fg': string;
        '--lwm-loader-bg': string;
        '--lwm-stroke': string;
    };
    dark: {
        '--lwm-bg': string;
        '--lwm-fg': string;
        '--lwm-loader-bg': string;
        '--lwm-stroke': string;
    };
};
/**
 * Apply theme to document
 */
export declare function applyTheme(theme: 'light' | 'dark'): void;
//# sourceMappingURL=config.d.ts.map