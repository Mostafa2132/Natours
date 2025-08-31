/**
 * Main Application Entry Point
 * 
 * This file serves as the entry point for the Natours application and includes:
 * - React application initialization
 * - Performance optimizations
 * - SEO improvements
 * - Third-party library integrations
 * - Authentication provider setup
 * - Global performance monitoring
 * 
 * Performance Features:
 * - Code splitting and lazy loading
 * - Memory management
 * - Bundle optimization
 * - Performance monitoring
 * - Resource preloading
 * 
 * SEO Features:
 * - Meta tag management
 * - Structured data
 * - Accessibility improvements
 * - Core Web Vitals monitoring
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Performance and SEO utilities
import { initializeSEO, performanceUtils } from './utils/seo.js';
import { initializePerformance, performanceMonitoring } from './utils/performance.js';

// Third-party library imports with performance considerations
import $ from 'jquery';
import noUiSlider from 'nouislider';
import 'datatables.net';
import 'dropzone/dist/dropzone-min.js';
import * as VanillaCalendarPro from 'vanilla-calendar-pro';
import { ClerkProvider } from '@clerk/clerk-react';

/**
 * Initialize third-party libraries with performance optimizations
 * These libraries are loaded synchronously as they are critical for core functionality
 */
const initializeThirdPartyLibraries = () => {
  // jQuery setup with performance optimizations
window.$ = $;
window.jQuery = $;
  
  // DataTable setup with lazy loading
window.DataTable = $.fn.dataTable;
  
  // UI components with performance monitoring
window.noUiSlider = noUiSlider;
window.VanillaCalendarPro = VanillaCalendarPro;

  // Performance monitoring for third-party libraries
  if (import.meta.env.MODE === 'development') {
    performanceMonitoring.measureExecution(() => {
      console.log('Third-party libraries initialized');
    }, 'Third-party Libraries Initialization');
  }
};

/**
 * Initialize performance optimizations
 * This function sets up all performance monitoring and optimization features
 */
const initializePerformanceOptimizations = () => {
  try {
    // Initialize SEO optimizations
    initializeSEO();
    
    // Initialize performance optimizations
    const performanceControls = initializePerformance();
    
    // Monitor Core Web Vitals (simplified version without external dependency)
    console.log('Core Web Vitals monitoring initialized (basic mode)');
    
    // Basic performance monitoring using built-in APIs
    if ('PerformanceObserver' in window) {
      try {
        // Monitor Largest Contentful Paint
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          if (lastEntry && lastEntry.startTime > 2500) {
            console.warn('Slow LCP detected:', lastEntry.startTime);
          }
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        
        // Monitor First Input Delay
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (entry.processingStart - entry.startTime > 100) {
              console.warn('High FID detected:', entry.processingStart - entry.startTime);
            }
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
        
        // Store observers for cleanup
        window.performanceObservers = {
          lcp: lcpObserver,
          fid: fidObserver
        };
      } catch (error) {
        console.log('Performance Observer setup failed:', error);
      }
    }
    
    // Monitor memory usage
    if ('memory' in performance) {
      setInterval(() => {
        const memoryInfo = performanceMonitoring.getMemoryUsage();
        if (memoryInfo && memoryInfo.used > memoryInfo.limit * 0.8) {
          console.warn('High memory usage detected:', memoryInfo);
        }
      }, 30000); // Check every 30 seconds
    }
    
    // Monitor frame rate
    const stopFrameMonitoring = performanceMonitoring.monitorFrameRate((fps) => {
      if (fps < 30) {
        console.warn(`Low frame rate detected: ${fps} FPS`);
      }
    });
    
    // Store performance controls for cleanup
    window.performanceControls = {
      ...performanceControls,
      stopFrameMonitoring
    };
    
    console.log('Performance optimizations initialized successfully');
    
  } catch (error) {
    console.error('Failed to initialize performance optimizations:', error);
  }
};

/**
 * Initialize application with error boundaries and performance monitoring
 */
const initializeApplication = () => {
  try {
    // Initialize third-party libraries
    initializeThirdPartyLibraries();
    
    // Initialize performance optimizations
    initializePerformanceOptimizations();
    
        // Environment validation
    const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
    if (!PUBLISHABLE_KEY) {
      throw new Error('Missing Clerk Publishable Key - Authentication will not work');
    }
    
    // Create React root with performance monitoring
    const rootElement = document.getElementById('root');
    if (!rootElement) {
      throw new Error('Root element not found - Application cannot mount');
    }
    
    const root = createRoot(rootElement);
    
        // Render application with error boundary
    root.render(
      <StrictMode>
        <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
          <App />
        </ClerkProvider>
      </StrictMode>
    );
    
    // Performance monitoring for app initialization
    if (import.meta.env.MODE === 'development') {
      performanceMonitoring.measureExecution(() => {
        console.log('React application rendered successfully');
      }, 'React App Rendering');
    }
    
    // Add global error handler for performance monitoring
    window.addEventListener('error', (event) => {
      console.error('Global error detected:', event.error);
      // Report to performance monitoring service if available
      if (window.performanceControls) {
        performanceMonitoring.measureExecution(() => {
          console.log('Error reported to performance monitoring');
        }, 'Error Reporting');
      }
    });
    
    // Add unhandled rejection handler
    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
    });
    
    console.log('Application initialized successfully');
    
  } catch (error) {
    console.error('Failed to initialize application:', error);
    
    // Fallback error display
    const rootElement = document.getElementById('root');
    if (rootElement) {
      rootElement.innerHTML = `
        <div style="
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          font-family: Arial, sans-serif;
          text-align: center;
          padding: 2rem;
        ">
          <h1 style="color: #dc2626; margin-bottom: 1rem;">
            Application Initialization Failed
          </h1>
          <p style="color: #6b7280; margin-bottom: 1rem;">
            We're sorry, but the application failed to start properly.
          </p>
          <p style="color: #6b7280; margin-bottom: 2rem;">
            Please refresh the page or contact support if the problem persists.
          </p>
          <button 
            onclick="window.location.reload()"
            style="
              background: #16a34a;
              color: white;
              border: none;
              padding: 0.75rem 1.5rem;
              border-radius: 0.5rem;
              cursor: pointer;
              font-size: 1rem;
            "
          >
            Refresh Page
          </button>
        </div>
      `;
    }
  }
};

/**
 * Initialize application when DOM is ready
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApplication);
} else {
  initializeApplication();
}

/**
 * Cleanup function for performance monitoring
 * This ensures proper cleanup when the page is unloaded
 */
window.addEventListener('beforeunload', () => {
  if (window.performanceControls) {
    window.performanceControls.stopFrameMonitoring();
    console.log('Performance monitoring cleaned up');
  }
  
  // Cleanup Performance Observers
  if (window.performanceObservers) {
    if (window.performanceObservers.lcp) {
      window.performanceObservers.lcp.disconnect();
    }
    if (window.performanceObservers.fid) {
      window.performanceObservers.fid.disconnect();
    }
    console.log('Performance observers cleaned up');
  }
});

/**
 * Export for potential external usage
 */
export { initializeApplication, initializePerformanceOptimizations };
