declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'division_calculation'
  | 'animation_started'
  | 'practice_started'
  | 'quiz_completed'
  | 'learning_module_opened';

export function trackEvent(name: AnalyticsEventName, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params ?? {});
  }
}
