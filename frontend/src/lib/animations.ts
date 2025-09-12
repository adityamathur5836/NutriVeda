// Animation utilities for NutriVeda

export const animations = {
  // Entrance animations
  fadeIn: 'animate-fadeIn',
  slideInUp: 'animate-slideInUp',
  slideInDown: 'animate-slideInDown',
  slideInLeft: 'animate-slideInLeft',
  slideInRight: 'animate-slideInRight',
  scaleIn: 'animate-scaleIn',
  bounceIn: 'animate-bounceIn',
  
  // Exit animations
  fadeOut: 'animate-fadeOut',
  slideOutUp: 'animate-slideOutUp',
  slideOutDown: 'animate-slideOutDown',
  slideOutLeft: 'animate-slideOutLeft',
  slideOutRight: 'animate-slideOutRight',
  scaleOut: 'animate-scaleOut',
  
  // Loading animations
  spin: 'animate-spin',
  pulse: 'animate-pulse',
  bounce: 'animate-bounce',
  ping: 'animate-ping',
  
  // Hover effects
  hoverScale: 'hover:scale-105 transition-transform duration-200',
  hoverLift: 'hover:-translate-y-1 hover:shadow-lg transition-all duration-200',
  hoverGlow: 'hover:shadow-glow transition-shadow duration-200',
  hoverBrightness: 'hover:brightness-110 transition-all duration-200',
  
  // Focus effects
  focusRing: 'focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 focus:outline-none',
  focusScale: 'focus:scale-105 transition-transform duration-200',
  
  // Stagger delays
  stagger: {
    '100': 'animation-delay-100',
    '200': 'animation-delay-200',
    '300': 'animation-delay-300',
    '400': 'animation-delay-400',
    '500': 'animation-delay-500',
  }
};

// Animation timing functions
export const easings = {
  easeInOut: 'ease-in-out',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  linear: 'linear',
  spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

// Duration classes
export const durations = {
  fast: 'duration-150',
  normal: 'duration-200',
  slow: 'duration-300',
  slower: 'duration-500',
  slowest: 'duration-700',
};

// Intersection Observer for scroll animations
export function createScrollAnimationObserver(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options?: IntersectionObserverInit
): IntersectionObserver {
  return new IntersectionObserver(callback, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    ...options
  });
}

// Staggered animation utility
export function staggerChildren(
  container: HTMLElement,
  animationClass: string,
  delay: number = 100
): void {
  const children = Array.from(container.children) as HTMLElement[];
  
  children.forEach((child, index) => {
    setTimeout(() => {
      child.classList.add(animationClass);
    }, index * delay);
  });
}

// Smooth scroll utility
export function smoothScrollTo(
  element: HTMLElement | string,
  options?: ScrollIntoViewOptions
): void {
  const target = typeof element === 'string' 
    ? document.querySelector(element) as HTMLElement
    : element;
    
  if (target) {
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      ...options
    });
  }
}

// Ripple effect utility
export function createRippleEffect(
  event: React.MouseEvent<HTMLElement>,
  color: string = 'rgba(255, 255, 255, 0.6)'
): void {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    background: ${color};
    transform: scale(0);
    animation: ripple 0.6s linear;
    left: ${x}px;
    top: ${y}px;
    width: ${size}px;
    height: ${size}px;
    pointer-events: none;
  `;
  
  button.style.position = 'relative';
  button.style.overflow = 'hidden';
  button.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Loading skeleton utility
export function createSkeletonLoader(
  width: string = '100%',
  height: string = '1rem',
  className: string = ''
): string {
  return `
    <div class="animate-pulse bg-slate-200 rounded ${className}" 
         style="width: ${width}; height: ${height};">
    </div>
  `;
}

// Parallax scroll utility
export function createParallaxEffect(
  element: HTMLElement,
  speed: number = 0.5
): () => void {
  const handleScroll = () => {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * speed;
    element.style.transform = `translateY(${parallax}px)`;
  };
  
  window.addEventListener('scroll', handleScroll);
  
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}

// Typewriter effect utility
export function typewriterEffect(
  element: HTMLElement,
  text: string,
  speed: number = 50
): Promise<void> {
  return new Promise((resolve) => {
    let i = 0;
    element.textContent = '';
    
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}

// Number counter animation
export function animateNumber(
  element: HTMLElement,
  start: number,
  end: number,
  duration: number = 1000,
  easing: (t: number) => number = (t) => t
): void {
  const startTime = performance.now();
  
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easing(progress);
    
    const current = start + (end - start) * easedProgress;
    element.textContent = Math.floor(current).toString();
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };
  
  requestAnimationFrame(animate);
}

// Shake animation for errors
export function shakeElement(element: HTMLElement): void {
  element.classList.add('animate-shake');
  setTimeout(() => {
    element.classList.remove('animate-shake');
  }, 500);
}

// Glow effect for success
export function glowElement(element: HTMLElement, color: string = 'green'): void {
  element.classList.add(`animate-glow-${color}`);
  setTimeout(() => {
    element.classList.remove(`animate-glow-${color}`);
  }, 1000);
}

// Floating animation
export function floatElement(element: HTMLElement): void {
  element.classList.add('animate-float');
}

// Morphing loader
export function createMorphingLoader(): HTMLElement {
  const loader = document.createElement('div');
  loader.className = 'animate-morph w-8 h-8 bg-blue-500 rounded-full';
  return loader;
}

// Page transition utilities
export const pageTransitions = {
  fadeIn: 'animate-fadeIn',
  slideInFromRight: 'animate-slideInRight',
  slideInFromLeft: 'animate-slideInLeft',
  scaleIn: 'animate-scaleIn',
};

// Micro-interaction presets
export const microInteractions = {
  button: `
    transform transition-all duration-200 ease-in-out
    hover:scale-105 hover:shadow-lg
    active:scale-95
    focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
  `,
  
  card: `
    transform transition-all duration-300 ease-in-out
    hover:-translate-y-1 hover:shadow-xl
  `,
  
  input: `
    transition-all duration-200 ease-in-out
    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    focus:scale-105
  `,
  
  icon: `
    transform transition-all duration-200 ease-in-out
    hover:scale-110 hover:rotate-12
  `,
  
  link: `
    transition-all duration-200 ease-in-out
    hover:text-blue-600 hover:underline
    hover:decoration-2 hover:underline-offset-4
  `,
};

// Animation state management
export class AnimationManager {
  private animations: Map<string, Animation> = new Map();
  
  register(id: string, animation: Animation): void {
    this.animations.set(id, animation);
  }
  
  play(id: string): void {
    const animation = this.animations.get(id);
    if (animation) {
      animation.play();
    }
  }
  
  pause(id: string): void {
    const animation = this.animations.get(id);
    if (animation) {
      animation.pause();
    }
  }
  
  cancel(id: string): void {
    const animation = this.animations.get(id);
    if (animation) {
      animation.cancel();
      this.animations.delete(id);
    }
  }
  
  cancelAll(): void {
    this.animations.forEach((animation) => animation.cancel());
    this.animations.clear();
  }
}

export const animationManager = new AnimationManager();
