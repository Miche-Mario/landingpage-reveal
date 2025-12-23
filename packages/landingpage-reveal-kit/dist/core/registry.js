import gsap from 'gsap';
let pluginsRegistered = false;
/**
 * Initialize GSAP kit and register plugins
 */
export async function initGSAPKit() {
    if (pluginsRegistered) {
        return;
    }
    try {
        const [Flip, SplitText] = await Promise.all([
            import('gsap/Flip').then(m => m.Flip),
            import('gsap/SplitText').then(m => m.SplitText),
        ]);
        gsap.registerPlugin(Flip, SplitText);
        pluginsRegistered = true;
    }
    catch (error) {
        console.error('[Landing Page Reveal Kit] Failed to register GSAP plugins:', error);
        throw error;
    }
}
/**
 * Register GSAP plugins manually
 */
export function registerPlugins(Flip, SplitText) {
    gsap.registerPlugin(Flip, SplitText);
    pluginsRegistered = true;
}
/**
 * Check if plugins are registered
 */
export function arePluginsRegistered() {
    return pluginsRegistered;
}
