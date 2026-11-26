type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: EventData) => void;
    };
  }
}

export const trackEvent = (eventName: string, eventData?: EventData) => {
  if (import.meta.env.DEV) {
    console.log(`[Umami DEV]: ${eventName}`, eventData);
    return;
  }

  window.umami?.track(eventName, eventData);
};