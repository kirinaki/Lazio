export function page(path: string, callback: () => void) {
    const regex = new RegExp('^' + path.replace(/:[^\/]+/g, '[^\\/]+') + '$');
    if (regex.test(window.location.pathname)) {
        callback();
    }
}

