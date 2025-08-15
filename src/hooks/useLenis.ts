import { useEffect } from 'react';

export const useLenis = () => {
  useEffect(() => {
    // Dynamic import for Lenis
    let lenis: any;
    
    const initLenis = async () => {
      try {
        const Lenis = (await import('lenis')).default;
        
        lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        const raf = (time: number) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };

        requestAnimationFrame(raf);

        // Add scroll event listener for custom animations
        lenis.on('scroll', (e: any) => {
          // Custom scroll animations can be added here
          const scrollY = e.scroll;
          document.documentElement.style.setProperty('--scroll-y', scrollY.toString());
        });

      } catch (error) {
        console.warn('Lenis failed to load, falling back to native scroll');
      }
    };

    // Only initialize on desktop/tablet for better performance
    const isMobile = window.innerWidth < 768;
    if (!isMobile) {
      initLenis();
    }

    return () => {
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);
};
