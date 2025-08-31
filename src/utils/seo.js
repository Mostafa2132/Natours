/**
 * SEO Utilities and Performance Optimizations
 * 
 * This file contains utilities for:
 * - Meta tag management
 * - Performance optimization
 * - SEO best practices
 * - Accessibility improvements
 * - Core Web Vitals optimization
 */

/**
 * Generate meta tags for different pages
 * @param {Object} config - SEO configuration object
 * @param {string} config.title - Page title
 * @param {string} config.description - Page description
 * @param {string} config.keywords - Page keywords
 * @param {string} config.image - Open Graph image URL
 * @param {string} config.url - Page URL
 * @param {string} config.type - Content type (website, article, etc.)
 * @returns {Object} Meta tags object
 */
export const generateMetaTags = (config) => {
  const {
    title = "Natours - Adventure Tours & Travel Experiences",
    description = "Discover amazing adventures with Natours. From mountain trekking to desert safaris, explore the world with our expert guides and unforgettable experiences.",
    keywords = "adventure tours, travel experiences, mountain trekking, desert safari, adventure travel, guided tours",
    image = "/imgs/logo-green.png",
    url = window.location.href,
    type = "website"
  } = config;

  return {
    // Basic Meta Tags
    title: `${title} | Natours`,
    description,
    keywords,
    
    // Open Graph Meta Tags
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:url": url,
    "og:type": type,
    "og:site_name": "Natours",
    
    // Twitter Card Meta Tags
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    
    // Additional Meta Tags
    "robots": "index, follow",
    "author": "Natours",
    "viewport": "width=device-width, initial-scale=1.0",
    "theme-color": "#16a34a"
  };
};

/**
 * Update page meta tags dynamically
 * @param {Object} metaTags - Meta tags object from generateMetaTags
 */
export const updateMetaTags = (metaTags) => {
  // Update title
  if (metaTags.title) {
    document.title = metaTags.title;
  }

  // Update meta tags
  Object.entries(metaTags).forEach(([property, content]) => {
    if (property === 'title') return; // Skip title as it's handled separately
    
    let selector = `meta[property="${property}"]`;
    if (property.startsWith('og:')) {
      selector = `meta[property="${property}"]`;
    } else if (property.startsWith('twitter:')) {
      selector = `meta[name="${property}"]`;
    } else {
      selector = `meta[name="${property}"]`;
    }
    
    let metaTag = document.querySelector(selector);
    
    if (!metaTag) {
      metaTag = document.createElement('meta');
      if (property.startsWith('og:')) {
        metaTag.setAttribute('property', property);
      } else {
        metaTag.setAttribute('name', property);
      }
      document.head.appendChild(metaTag);
    }
    
    metaTag.setAttribute('content', content);
  });
};

/**
 * Generate structured data for tours
 * @param {Object} tour - Tour object
 * @returns {Object} Structured data object
 */
export const generateTourStructuredData = (tour) => {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": tour.title,
    "description": tour.subTitle || tour.description,
    "image": tour.img,
    "url": `${window.location.origin}/tour/${tour.id}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": tour.location || "Various Locations"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": tour.rate || 5,
      "reviewCount": tour.numsOfRates || 0
    },
    "offers": {
      "@type": "Offer",
      "price": tour.price,
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    }
  };
};

/**
 * Performance optimization utilities
 */
export const performanceUtils = {
  /**
   * Lazy load images with intersection observer
   * @param {string} selector - CSS selector for images
   */
  lazyLoadImages: (selector = 'img[data-src]') => {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });

      document.querySelectorAll(selector).forEach(img => {
        imageObserver.observe(img);
      });
    }
  },

  /**
   * Preload critical resources
   * @param {Array} resources - Array of resource URLs to preload
   */
  preloadResources: (resources = []) => {
    resources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource.url;
      link.as = resource.type || 'fetch';
      if (resource.crossOrigin) {
        link.crossOrigin = resource.crossOrigin;
      }
      document.head.appendChild(link);
    });
  },

  /**
   * Debounce function for performance optimization
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in milliseconds
   * @returns {Function} Debounced function
   */
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle function for performance optimization
   * @param {Function} func - Function to throttle
   * @param {number} limit - Time limit in milliseconds
   * @returns {Function} Throttled function
   */
  throttle: (func, limit) => {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
};

/**
 * Accessibility utilities
 */
export const accessibilityUtils = {
  /**
   * Add skip link for keyboard navigation
   */
  addSkipLink: () => {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-green-600 text-white px-4 py-2 rounded z-50';
    document.body.insertBefore(skipLink, document.body.firstChild);
  },

  /**
   * Add focus indicators for keyboard navigation
   */
  addFocusIndicators: () => {
    const style = document.createElement('style');
    style.textContent = `
      .focus-visible:focus {
        outline: 2px solid #16a34a;
        outline-offset: 2px;
      }
    `;
    document.head.appendChild(style);
  },

  /**
   * Announce dynamic content changes to screen readers
   * @param {string} message - Message to announce
   */
  announceToScreenReader: (message) => {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }
};

/**
 * Core Web Vitals optimization
 */
export const coreWebVitals = {
  /**
   * Measure and report Core Web Vitals
   */
  measureCoreWebVitals: () => {
    if ('web-vital' in window) {
      import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
        getCLS(console.log);
        getFID(console.log);
        getFCP(console.log);
        getLCP(console.log);
        getTTFB(console.log);
      });
    }
  },

  /**
   * Optimize images for better performance
   * @param {HTMLImageElement} img - Image element to optimize
   */
  optimizeImage: (img) => {
    // Add loading="lazy" for images below the fold
    if (!img.loading) {
      img.loading = 'lazy';
    }
    
    // Add decoding="async" for better performance
    if (!img.decoding) {
      img.decoding = 'async';
    }
    
    // Add fetchpriority="high" for above-the-fold images
    if (img.dataset.priority === 'high') {
      img.fetchPriority = 'high';
    }
  }
};

/**
 * Initialize all SEO and performance optimizations
 */
export const initializeSEO = () => {
  // Add skip link
  accessibilityUtils.addSkipLink();
  
  // Add focus indicators
  accessibilityUtils.addFocusIndicators();
  
  // Measure Core Web Vitals
  coreWebVitals.measureCoreWebVitals();
  
  // Preload critical resources
  performanceUtils.preloadResources([
    { url: '/imgs/logo-green.png', type: 'image' },
    { url: '/imgs/logo-white.png', type: 'image' }
  ]);
  
  // Initialize lazy loading
  performanceUtils.lazyLoadImages();
};

/**
 * Export default configuration
 */
export default {
  generateMetaTags,
  updateMetaTags,
  generateTourStructuredData,
  performanceUtils,
  accessibilityUtils,
  coreWebVitals,
  initializeSEO
};
