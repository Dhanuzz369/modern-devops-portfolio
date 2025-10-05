// Performance optimization utilities for smooth 60fps animations

export class PerformanceOptimizer {
  private static instance: PerformanceOptimizer;
  private rafId: number | null = null;
  private callbacks: Set<() => void> = new Set();
  private isRunning = false;

  static getInstance(): PerformanceOptimizer {
    if (!PerformanceOptimizer.instance) {
      PerformanceOptimizer.instance = new PerformanceOptimizer();
    }
    return PerformanceOptimizer.instance;
  }

  addCallback(callback: () => void): void {
    this.callbacks.add(callback);
    if (!this.isRunning) {
      this.start();
    }
  }

  removeCallback(callback: () => void): void {
    this.callbacks.delete(callback);
    if (this.callbacks.size === 0) {
      this.stop();
    }
  }

  private start(): void {
    this.isRunning = true;
    this.tick();
  }

  private stop(): void {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick = (): void => {
    if (!this.isRunning) return;

    this.callbacks.forEach(callback => {
      try {
        callback();
      } catch (error) {
        console.error('Animation callback error:', error);
      }
    });

    this.rafId = requestAnimationFrame(this.tick);
  };
}

// Throttle function for performance-critical operations
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Debounce function for resize events
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return function (this: any, ...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};

// Check if device supports high performance rendering
export const isHighPerformanceDevice = (): boolean => {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null;
  
  if (!gl) return false;
  
  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
  if (debugInfo) {
    const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
    // Check for dedicated GPU indicators
    return /nvidia|amd|intel.*iris|intel.*uhd|apple/i.test(renderer as string);
  }
  
  return navigator.hardwareConcurrency > 4;
};

// Adaptive quality settings based on device performance
export const getOptimalSettings = () => {
  const isHighPerf = isHighPerformanceDevice();
  const pixelRatio = Math.min(window.devicePixelRatio, isHighPerf ? 2 : 1.5);
  
  return {
    pixelRatio,
    geometryDetail: isHighPerf ? 256 : 128,
    animationQuality: isHighPerf ? 'high' : 'medium',
    enableAdvancedEffects: isHighPerf
  };
};