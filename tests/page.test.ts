import {describe, expect, it, vi} from 'vitest';
import * as Component from '../src';

describe('page', () => {
    it('executes the callback when the route matches', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/test'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/test', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('does not execute the callback when the route does not match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/other'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/test', callback);
        expect(callback).not.toHaveBeenCalled();
    });

    it('executes the callback for dynamic route', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/123'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:id', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('does not execute the callback for unmatched dynamic route', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:id', callback);
        expect(callback).not.toHaveBeenCalled();
    })

    it('executes the callback for double dynamic route', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/123/post/456'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:userId/post/:postId', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('does not execute the callback for unmatched double dynamic route', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/123/post'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:userId/post/:postId', callback);
        expect(callback).not.toHaveBeenCalled();
    })

    it('executes the callback for grouped paths', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/admin/dashboard'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/admin/*', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('does not execute the callback for unmatched grouped route', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/dashboard'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/admin/*', callback);
        expect(callback).not.toHaveBeenCalled();
    })

    it('executes the callback when any of multiple paths match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/admin/settings'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page(['/admin/*', '/user/*', '/guest/*'], callback);
        expect(callback).toHaveBeenCalled();
    });

    it('does not execute the callback when none of the multiple paths match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/unknown/path'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page(['/admin/*', '/user/*', '/guest/*'], callback);
        expect(callback).not.toHaveBeenCalled();
    })
});
