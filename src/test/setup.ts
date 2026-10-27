import 'fake-indexeddb/auto';
import '@testing-library/jest-dom/vitest';

// jsdom medya oynatmayı desteklemez; sesler "çalınmış" gibi hemen biter.
if (typeof window !== 'undefined') {
  Object.defineProperty(HTMLMediaElement.prototype, 'play', {
    configurable: true,
    value(this: HTMLMediaElement) {
      setTimeout(() => this.dispatchEvent(new Event('ended')), 0);
      return Promise.resolve();
    },
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'pause', { configurable: true, value() {} });
  window.scrollTo = () => {};
}
