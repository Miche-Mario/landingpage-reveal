/**
 * Default configuration for Landing Page Reveal Kit
 */
export const defaultConfig = {
    variant: 'clean',
    theme: 'light',
    reducedMotion: false,
    debug: false,
};
/**
 * Global configuration state
 */
let globalConfig = { ...defaultConfig };
/**
 * Set global configuration
 */
export function setGlobalConfig(config) {
    globalConfig = { ...globalConfig, ...config };
    if (globalConfig.debug) {
        console.log('[Landing Page Reveal Kit] Config updated:', globalConfig);
    }
}
/**
 * Get current global configuration
 */
export function getGlobalConfig() {
    return { ...globalConfig };
}
/**
 * Merge global config with local options
 */
export function mergeConfig(options) {
    return { ...globalConfig, ...options };
}
/**
 * CSS custom properties for theming
 */
export const cssVariables = {
    light: {
        '--lwm-bg': '#f1efe7',
        '--lwm-fg': '#1f1f1f',
        '--lwm-loader-bg': '#e0e0d8',
        '--lwm-stroke': 'rgba(0, 0, 0, 0.2)',
    },
    dark: {
        '--lwm-bg': '#1f1f1f',
        '--lwm-fg': '#f1efe7',
        '--lwm-loader-bg': '#2a2a2a',
        '--lwm-stroke': 'rgba(255, 255, 255, 0.2)',
    },
};
/**
 * Apply theme to document
 */
export function applyTheme(theme) {
    const root = document.documentElement;
    const vars = cssVariables[theme];
    Object.entries(vars).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });
    root.setAttribute('data-theme', theme);
}
