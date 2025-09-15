/**
 * Executes the callback if the current pathname matches the given path pattern.
 * Supports dynamic segments (e.g., /user/:id) and wildcard grouping (e.g., /admin/*).
 * @param path Route pattern to match.
 * @param callback Function to execute if the route matches.
 */
export function page(path: string, callback: () => void) {
    if (!path) return; // Guard clause: path must be provided
    if (!window?.location?.pathname) return; // Guard clause: pathname must exist

    // Convert path pattern to regex
    let regexString = '^' + path
        .replace(/:[^\/]+/g, '[^\\/]+') // Dynamic segments
        .replace(/\*/g, '.*')            // Wildcard grouping
        + '$';

    const regex = new RegExp(regexString);
    if (!regex.test(window.location.pathname)) return; // Guard clause: route must match
    callback();
}
