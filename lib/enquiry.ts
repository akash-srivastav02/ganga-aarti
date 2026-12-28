declare global {
  interface Window {
    selectItem?: (value: string) => void;
  }
}

/**
 * Mirrors the static site's global selectItem(): a card's "Enquire" button
 * sets the enquiry form's item select, scrolls to #enquire and focuses the
 * name field. Registered by EnquiryForm when it mounts.
 */
export function registerSelectItem(handler: (value: string) => void): () => void {
  window.selectItem = handler;
  return () => {
    if (window.selectItem === handler) {
      delete window.selectItem;
    }
  };
}

export function selectItem(value: string): void {
  window.selectItem?.(value);
}
