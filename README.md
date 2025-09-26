# React Flipbook Menu Application

A beautiful and interactive digital menu flipbook built with React, TypeScript, and the react-pageflip library. Features realistic page-flip animations, responsive design, and modern UI.

## Features

- 📖 Realistic page-flip animations using react-pageflip
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🖱️ Multiple interaction methods (click, swipe, navigation buttons)
- 🎨 Modern UI with Tailwind CSS
- 🖼️ Dynamic image loading with loading states
- ⚡ Built with Vite for fast development

## Setup Instructions

### Adding Your Menu Images

1. Create a `public/menu-images/` folder in your project
2. Add your menu page images as:
   - `page1.jpg`
   - `page2.jpg`
   - `page3.jpg`
   - etc.

3. Update the `useMenuImages.ts` hook to use local images:

```typescript
// Uncomment and modify this section in src/hooks/useMenuImages.ts
const localImages = [];
for (let i = 1; i <= 8; i++) {
  try {
    const imagePath = `/menu-images/page${i}.jpg`;
    localImages.push(imagePath);
  } catch {
    break;
  }
}
```

### Navigation Controls

- **Next/Previous Buttons**: Navigate through pages
- **Click on Page Corners**: Click the edges to flip pages
- **Swipe Gestures**: Swipe left/right on mobile devices
- **Reset Button**: Return to the first page

### Customization

#### Flipbook Settings
Modify the HTMLFlipBook component props in `src/components/FlipBook.tsx`:
- `width` & `height`: Adjust book dimensions
- `flippingTime`: Change animation speed
- `swipeDistance`: Adjust swipe sensitivity

#### Styling
The app uses Tailwind CSS. Key classes can be found in:
- `src/App.tsx`: Main layout and background
- `src/components/FlipBook.tsx`: Flipbook styling and controls

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Browser Support

- Modern browsers with ES6+ support
- Mobile Safari and Chrome
- Desktop Chrome, Firefox, Safari, Edge

## Tips for Best Results

1. Use high-quality images (300-400px width recommended)
2. Ensure images have consistent aspect ratios
3. Optimize images for web (keep file sizes reasonable)
4. Test on various devices for responsiveness