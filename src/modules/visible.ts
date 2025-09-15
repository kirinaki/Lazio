export function visible(element: HTMLElement, callback: () => void): void {
    if (!element) return;
    if (typeof callback !== 'function') return;

    let called = false;
    const observer = new IntersectionObserver((entries) => {
        if (!entries || entries.length === 0) return;
        if (!entries[0].isIntersecting) return;
        if (called) return;
        called = true;
        callback();
        observer.disconnect();
    });

    observer.observe(element);
}
