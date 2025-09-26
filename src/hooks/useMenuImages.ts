import { useState, useEffect } from 'react';

export const useMenuImages = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadImages = () => {
      try {
        setLoading(true);

        // Load menu images from public/menu-images/ folder
        const menuImages = [
          '/menu-images/Screenshot 2025-09-26 161820.png',
          '/menu-images/Screenshot 2025-09-26 161848.png',
          '/menu-images/Screenshot 2025-09-26 161906.png',
          '/menu-images/Screenshot 2025-09-26 161922.png',
          '/menu-images/Screenshot 2025-09-26 161934.png',
          '/menu-images/Screenshot 2025-09-26 161948.png',
          '/menu-images/Screenshot 2025-09-26 162008.png',
          '/menu-images/Screenshot 2025-09-26 162022.png',
          '/menu-images/Screenshot 2025-09-26 162037.png',
          '/menu-images/Screenshot 2025-09-26 162054.png',
          '/menu-images/Screenshot 2025-09-26 162108.png',
          '/menu-images/Screenshot 2025-09-26 162126.png',
        ];

        setImages(menuImages);
        setError(null);
      } catch (err) {
        setError('Failed to load menu images');
        console.error('Error loading images:', err);
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  return { images, loading, error };
};