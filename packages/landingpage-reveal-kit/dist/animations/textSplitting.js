import { mergeConfig } from '../core/config';
import { shouldReduceMotion, querySelectorAll } from '../core/utils';
import { initGSAPKit } from '../core/registry';
/**
 * Setup text splitting with SplitText
 */
export async function setupTextSplitting(container = document, options) {
    const config = mergeConfig(options);
    // Reduced motion: skip splitting
    if (shouldReduceMotion(config)) {
        return {
            revert: () => { },
            kill: () => { },
        };
    }
    await initGSAPKit();
    const { SplitText } = await import('gsap/SplitText');
    const selectors = options?.selectors || 'h1, h2, p, a';
    const splitType = options?.splitType || 'lines';
    const linesClass = options?.linesClass || 'line';
    const wrapLines = options?.wrapLines !== false;
    const textElements = querySelectorAll(selectors, container);
    const splitInstances = [];
    textElements.forEach((element) => {
        try {
            const split = new SplitText(element, {
                type: splitType,
                linesClass,
            });
            splitInstances.push(split);
            if (wrapLines && split.lines) {
                split.lines.forEach((line) => {
                    const htmlLine = line;
                    const textContent = htmlLine.textContent;
                    if (textContent) {
                        htmlLine.innerHTML = `<span>${textContent}</span>`;
                    }
                });
            }
        }
        catch (error) {
            if (config.debug) {
                console.warn('[Text Splitting] Failed to split element:', element, error);
            }
        }
    });
    return {
        revert: () => {
            splitInstances.forEach(split => {
                try {
                    split.revert();
                }
                catch (error) {
                    if (config.debug) {
                        console.warn('[Text Splitting] Failed to revert:', error);
                    }
                }
            });
        },
        kill: () => {
            splitInstances.forEach(split => {
                try {
                    split.revert();
                }
                catch (error) {
                    if (config.debug) {
                        console.warn('[Text Splitting] Failed to kill:', error);
                    }
                }
            });
        },
    };
}
