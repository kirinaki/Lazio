/**
 * Executes the callback if the current pathname matches the given path pattern(s).
 * Supports dynamic segments (e.g., /user/:id), wildcard grouping (e.g., /admin/*), and multiple paths.
 * @param path Route pattern(s) to match. Can be a string or an array of strings.
 * @param callback Function to execute if the route matches.
 */
export function page(path: string | string[], callback: () => void) {
    if (!path) return; // Guard clause: path must be provided
    if (!window?.location?.pathname) return; // Guard clause: pathname must exist

    const paths = Array.isArray(path) ? path : [path];
    for (const p of paths) {
        let regexString = '^' + p
            .replace(/:[^\/]+/g, '[^\\/]+') // Dynamic segments
            .replace(/\*/g, '.*')            // Wildcard grouping
            + '$';
        const regex = new RegExp(regexString);
        if (regex.test(window.location.pathname)) {
            callback();
            return;
        }
    }
}
