# Landing Page Reveal - Vanilla Demo

Vanilla HTML/CSS/JS demo using `@launchwithmario/landingpage-reveal-kit`.

## Features

- Counter animation with digit transitions
- Image flip animations using GSAP Flip
- Text splitting and reveal animations
- Complete landing page orchestration
- Full TypeScript support in the underlying kit

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

Edit `script.js` to customize animation options:

```javascript
const reveal = await createLandingReveal(container, {
  variant: 'cinematic', // 'clean' | 'bold' | 'cinematic'
  counter: {
    duration: 2.5,
  },
  imageFlip: {
    scale: 2.5,
    stagger: 0.1,
  },
  // ... more options
});
```

## Assets

Place your images in the `public/` directory:
- `img1.jpg` through `img15.jpg` - Gallery images
- `logo.png` - Logo image

## Deployment

This project is configured for Vercel deployment. See `GIT_SETUP.md` for important Git configuration before deploying.

## License

MIT

