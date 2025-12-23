import { initGSAPKit, createLandingReveal } from '@launchwithmario/landingpage-reveal-kit';

document.addEventListener('DOMContentLoaded', async () => {
  // Initialize GSAP plugins
  await initGSAPKit();

  // Get container element
  const container = document.body;

  // Create landing reveal animation
  const reveal = await createLandingReveal(container, {
    variant: 'cinematic',
    counter: {
      duration: 2.5,
    },
    imageFlip: {
      duration: 1,
      stagger: 0.1,
      scale: 2.5,
    },
    textSplitting: {
      selectors: 'h1, h2, p, a',
      splitType: 'lines',
    },
    navText: {
      delay: 0.5,
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
    },
    headerText: {
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
    },
    siteInfoText: {
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
    },
    footerText: {
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
    },
    divider: {
      delay: 1.25,
      duration: 1,
      stagger: 0.5,
      ease: 'power3.inOut',
    },
    logo: {
      duration: 1,
      ease: 'power4.inOut',
    },
    onComplete: () => {
      console.log('Nexus universe revealed!');
    },
  });

  // Store reveal context for potential cleanup
  window.revealContext = reveal;
});

