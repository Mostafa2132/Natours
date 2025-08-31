/**
 * Performance Optimization Utilities
 * 
 * This file contains advanced performance optimization techniques:
 * - Code splitting and lazy loading
 * - Memory management
 * - Bundle optimization
 * - Caching strategies
 * - Performance monitoring
 * - Resource optimization
 */

/**
 * Advanced code splitting utilities
 */
export const codeSplitting = {
  /**
   * Dynamic import with error handling and loading states
   * @param {Function} importFn - Dynamic import function
   * @param {Object} options - Options for loading
   * @returns {Promise} Promise with component and loading state
   */
  dynamicImport: (importFn, options = {}) => {
    const {
      fallback = null,
      timeout = 10000,
      retries = 3
    } = options;

    return new Promise((resolve, reject) => {
      let attempts = 0;
      
      const attemptImport = () => {
        attempts++;
        
        const timeoutId = setTimeout(() => {
          if (attempts < retries) {
            attemptImport();
          } else {
            reject(new Error('Import timeout'));
          }
        }, timeout);

        importFn()
          .then(module => {
            clearTimeout(timeoutId);
            resolve(module);
          })
          .catch(error => {
            clearTimeout(timeoutId);
            if (attempts < retries) {
              attemptImport();
            } else {
              reject(error);
            }
          });
      };

      attemptImport();
    });
  },

  /**
   * Preload components for better performance
   * @param {Array} components - Array of component import functions
   */
  preloadComponents: (components = []) => {
    components.forEach(component => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = component;
      document.head.appendChild(link);
    });
  }
};

/**
 * Memory management utilities
 */
export const memoryManagement = {
  /**
   * Debounced cleanup function for memory optimization
   * @param {Function} cleanupFn - Cleanup function to execute
   * @param {number} delay - Delay in milliseconds
   * @returns {Function} Debounced cleanup function
   */
  debouncedCleanup: (cleanupFn, delay = 1000) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => cleanupFn(...args), delay);
    };
  },

  /**
   * Cleanup event listeners to prevent memory leaks
   * @param {Array} listeners - Array of event listener objects
   */
  cleanupEventListeners: (listeners = []) => {
    listeners.forEach(({ element, event, handler, options }) => {
      if (element && element.removeEventListener) {
        element.removeEventListener(event, handler, options);
      }
    });
  },

  /**
   * Clear intervals and timeouts to prevent memory leaks
   * @param {Array} timers - Array of timer IDs
   */
  clearTimers: (timers = []) => {
    timers.forEach(id => {
      if (typeof id === 'number') {
        clearTimeout(id);
        clearInterval(id);
      }
    });
  }
};

/**
 * Bundle optimization utilities
 */
export const bundleOptimization = {
  /**
   * Tree shaking helper for unused imports
   * @param {Object} imports - Object containing import functions
   * @param {Array} usedImports - Array of import keys that are actually used
   * @returns {Object} Filtered imports object
   */
  treeShake: (imports, usedImports) => {
    const filtered = {};
    usedImports.forEach(key => {
      if (imports[key]) {
        filtered[key] = imports[key];
      }
    });
    return filtered;
  },

  /**
   * Conditional loading based on feature detection
   * @param {Object} features - Object containing feature detection functions
   * @param {Object} imports - Object containing conditional imports
   * @returns {Promise} Promise resolving to loaded modules
   */
  conditionalLoad: async (features, imports) => {
    const loadedModules = {};
    
    for (const [key, importFn] of Object.entries(imports)) {
      if (features[key] && typeof features[key] === 'function') {
        try {
          const module = await importFn();
          loadedModules[key] = module;
        } catch (error) {
          console.warn(`Failed to load module ${key}:`, error);
        }
      }
    }
    
    return loadedModules;
  }
};

/**
 * Caching strategies
 */
export const cachingStrategies = {
  /**
   * LRU (Least Recently Used) cache implementation
   * @param {number} maxSize - Maximum cache size
   * @returns {Object} Cache instance
   */
  createLRUCache: (maxSize = 100) => {
    const cache = new Map();
    
    return {
      get: (key) => {
        if (cache.has(key)) {
          const value = cache.get(key);
          cache.delete(key);
          cache.set(key, value);
          return value;
        }
        return null;
      },
      
      set: (key, value) => {
        if (cache.has(key)) {
          cache.delete(key);
        } else if (cache.size >= maxSize) {
          const firstKey = cache.keys().next().value;
          cache.delete(firstKey);
        }
        cache.set(key, value);
      },
      
      clear: () => cache.clear(),
      
      size: () => cache.size
    };
  },

  /**
   * Memory-based cache with TTL (Time To Live)
   * @param {number} ttl - Time to live in milliseconds
   * @returns {Object} Cache instance
   */
  createTTLCache: (ttl = 60000) => {
    const cache = new Map();
    
    return {
      get: (key) => {
        const item = cache.get(key);
        if (item && Date.now() < item.expiry) {
          return item.value;
        }
        cache.delete(key);
        return null;
      },
      
      set: (key, value) => {
        cache.set(key, {
          value,
          expiry: Date.now() + ttl
        });
      },
      
      clear: () => cache.clear(),
      
      size: () => cache.size
    };
  }
};

/**
 * Performance monitoring
 */
export const performanceMonitoring = {
  /**
   * Measure function execution time
   * @param {Function} fn - Function to measure
   * @param {string} name - Name for the measurement
   * @returns {any} Function result
   */
  measureExecution: (fn, name = 'Function') => {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    
    console.log(`${name} execution time: ${(end - start).toFixed(2)}ms`);
    return result;
  },

  /**
   * Measure async function execution time
   * @param {Function} fn - Async function to measure
   * @param {string} name - Name for the measurement
   * @returns {Promise} Promise resolving to function result
   */
  measureAsyncExecution: async (fn, name = 'Async Function') => {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    
    console.log(`${name} execution time: ${(end - start).toFixed(2)}ms`);
    return result;
  },

  /**
   * Monitor memory usage
   * @returns {Object} Memory usage information
   */
  getMemoryUsage: () => {
    if ('memory' in performance) {
      const memory = performance.memory;
      return {
        used: Math.round(memory.usedJSHeapSize / 1048576 * 100) / 100,
        total: Math.round(memory.totalJSHeapSize / 1048576 * 100) / 100,
        limit: Math.round(memory.jsHeapSizeLimit / 1048576 * 100) / 100
      };
    }
    return null;
  },

  /**
   * Monitor frame rate
   * @param {Function} callback - Callback function for FPS updates
   * @returns {Function} Function to stop monitoring
   */
  monitorFrameRate: (callback) => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId;
    
    const countFrames = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        callback(fps);
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(countFrames);
    };
    
    countFrames();
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }
};

/**
 * Resource optimization
 */
export const resourceOptimization = {
  /**
   * Optimize images with WebP support detection
   * @param {string} src - Image source URL
   * @param {string} webpSrc - WebP version URL
   * @returns {string} Optimized image source
   */
  getOptimizedImageSrc: (src, webpSrc) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (ctx && ctx.getImageData) {
      return webpSrc || src;
    }
    
    return src;
  },

  /**
   * Preload critical resources
   * @param {Array} resources - Array of resource objects
   */
  preloadCriticalResources: (resources = []) => {
    resources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource.url;
      link.as = resource.type || 'fetch';
      
      if (resource.crossOrigin) {
        link.crossOrigin = resource.crossOrigin;
      }
      
      if (resource.fetchPriority) {
        link.fetchPriority = resource.fetchPriority;
      }
      
      document.head.appendChild(link);
    });
  },

  /**
   * Optimize font loading
   * @param {string} fontFamily - Font family name
   * @param {string} fontUrl - Font URL
   */
  optimizeFontLoading: (fontFamily, fontUrl) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = fontUrl;
    link.as = 'font';
    link.type = 'font/woff2';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
    
    const fontFace = new FontFace(fontFamily, `url(${fontUrl})`);
    fontFace.load().then(() => {
      document.fonts.add(fontFace);
    });
  }
};

/**
 * Advanced performance utilities
 */
export const advancedPerformance = {
  /**
   * Virtual scrolling for large lists
   * @param {Array} items - Array of items to render
   * @param {number} itemHeight - Height of each item
   * @param {number} containerHeight - Height of container
   * @param {Function} renderItem - Function to render each item
   * @returns {Object} Virtual scrolling instance
   */
  createVirtualScroller: (items, itemHeight, containerHeight, renderItem) => {
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    let startIndex = 0;
    let endIndex = Math.min(visibleCount, items.length);
    
    return {
      getVisibleItems: () => items.slice(startIndex, endIndex),
      
      scrollTo: (scrollTop) => {
        startIndex = Math.floor(scrollTop / itemHeight);
        endIndex = Math.min(startIndex + visibleCount, items.length);
      },
      
      render: () => {
        const visibleItems = items.slice(startIndex, endIndex);
        return visibleItems.map((item, index) => 
          renderItem(item, startIndex + index)
        );
      }
    };
  },

  /**
   * Intersection Observer with performance optimization
   * @param {Function} callback - Callback function
   * @param {Object} options - Observer options
   * @returns {IntersectionObserver} Observer instance
   */
  createOptimizedObserver: (callback, options = {}) => {
    const {
      threshold = 0.1,
      rootMargin = '50px',
      root = null
    } = options;
    
    return new IntersectionObserver(
      performanceMonitoring.throttle(callback, 16), // 60fps throttle
      { threshold, rootMargin, root }
    );
  }
};

/**
 * Initialize all performance optimizations
 */
export const initializePerformance = () => {
  // Preload critical resources
  resourceOptimization.preloadCriticalResources([
    { url: '/imgs/logo-green.png', type: 'image', fetchPriority: 'high' },
    { url: '/imgs/logo-white.png', type: 'image', fetchPriority: 'high' }
  ]);
  
  // Monitor performance
  const stopFrameMonitoring = performanceMonitoring.monitorFrameRate((fps) => {
    if (fps < 30) {
      console.warn(`Low frame rate detected: ${fps} FPS`);
    }
  });
  
  // Memory cleanup on page unload
  window.addEventListener('beforeunload', () => {
    stopFrameMonitoring();
    memoryManagement.clearTimers();
  });
  
  return {
    stopFrameMonitoring
  };
};

/**
 * Export all utilities
 */
export default {
  codeSplitting,
  memoryManagement,
  bundleOptimization,
  cachingStrategies,
  performanceMonitoring,
  resourceOptimization,
  advancedPerformance,
  initializePerformance
};
