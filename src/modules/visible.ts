/**
 * Observes one or multiple HTMLElements and triggers the callback when any becomes visible.
 * @param element HTMLElement or array of HTMLElements to observe
 * @param callback Function to execute when any element is visible
 */
export function visible(element: HTMLElement | HTMLElement[], callback: () => void): void {
    if (!element) return;
    if (typeof callback !== 'function') return;

    const elements = Array.isArray(element) ? element : [element];
    if (elements.length === 0) return;

    let called = false;
    const observers: IntersectionObserver[] = [];

    const handler = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
        if (!entries || entries.length === 0) return;
        for (const entry of entries) {
            if (entry.isIntersecting && !called) {
                called = true;
                callback();
                observers.forEach(obs => obs.disconnect());
                break;
            }
        }
    };

    for (const el of elements) {
        if (el instanceof HTMLElement) {
            const observer = new IntersectionObserver((entries) => handler(entries, observer));
            observers.push(observer);
            observer.observe(el);
        }
    }
}
