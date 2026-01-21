import "@testing-library/jest-dom";

// Optional: Add custom matchers or global test setup here
// Example: Mock IntersectionObserver if needed
if (!globalThis.IntersectionObserver) {
  globalThis.IntersectionObserver = class {
    constructor() {}
    disconnect() {}
    observe() {}
    unobserve() {}
    root = null;
    rootMargin = "";
    scrollMargin = "";
    thresholds = [];
    takeRecords() {
      return [];
    }
  } as typeof IntersectionObserver;
}

// Mock window.matchMedia if needed
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
