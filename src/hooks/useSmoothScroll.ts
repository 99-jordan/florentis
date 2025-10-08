import { useEffect } from 'react';

interface SmoothScrollOptions {
  duration?: number;
  easing?: (t: number) => number;
}

// Easing function for smooth momentum (similar to askvinny's feel)
const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);

export const useSmoothScroll = (options: SmoothScrollOptions = {}) => {
  const { duration = 1200, easing = easeOutQuart } = options;

  const smoothScrollTo = (targetPosition: number, offset: number = 80) => {
    const startPosition = window.pageYOffset;
    const finalPosition = targetPosition - offset;
    const distance = finalPosition - startPosition;
    const startTime = performance.now();

    const animateScroll = (currentTime: number) => {
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const easedProgress = easing(progress);
      
      const currentPosition = startPosition + (distance * easedProgress);
      window.scrollTo(0, currentPosition);

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  const scrollToElement = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      const targetPosition = element.offsetTop;
      smoothScrollTo(targetPosition);
    }
  };

  return { smoothScrollTo, scrollToElement };
};

// Enhanced scroll listener with momentum-based detection
export const useMomentumScroll = (callback: (direction: 'up' | 'down', velocity: number) => void) => {
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTimestamp = Date.now();
    let velocityBuffer: number[] = [];
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const currentTimestamp = Date.now();
          const deltaY = currentScrollY - lastScrollY;
          const deltaTime = currentTimestamp - lastTimestamp;
          
          // Calculate velocity (pixels per millisecond)
          const velocity = Math.abs(deltaY / deltaTime);
          
          // Keep a buffer of recent velocities for smoother detection
          velocityBuffer.push(velocity);
          if (velocityBuffer.length > 5) {
            velocityBuffer.shift();
          }
          
          // Average velocity for smoother momentum detection
          const avgVelocity = velocityBuffer.reduce((a, b) => a + b, 0) / velocityBuffer.length;
          
          if (Math.abs(deltaY) > 1) { // Only trigger if there's meaningful movement
            const direction = deltaY > 0 ? 'down' : 'up';
            callback(direction, avgVelocity);
          }
          
          lastScrollY = currentScrollY;
          lastTimestamp = currentTimestamp;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [callback]);
};
