import {describe, expect, it, vi} from 'vitest';
import * as Component from '../src';

describe('page', () => {
    it('ejecuta el callback si la ruta coincide', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/test'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/test', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('no ejecuta el callback si la ruta no coincide', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/other'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/test', callback);
        expect(callback).not.toHaveBeenCalled();
    });

    it('should execute when the route is dynamic', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/123'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:id', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('should not execute when the dynamic route does not match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:id', callback);
        expect(callback).not.toHaveBeenCalled();
    })

    it('should execute when the route is double dynamic', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/123/post/456'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:userId/post/:postId', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('should not execute when the double dynamic route does not match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/123/post'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/user/:userId/post/:postId', callback);
        expect(callback).not.toHaveBeenCalled();
    })

    it('should grouping paths', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/admin/dashboard'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/admin/*', callback);
        expect(callback).toHaveBeenCalled();
    });

    it('should not execute when the grouping route does not match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/user/dashboard'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page('/admin/*', callback);
        expect(callback).not.toHaveBeenCalled();
    })

    it('should execute when pass multiple paths in argument', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/admin/settings'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page(['/admin/*', '/user/*', '/guest/*'], callback);
        expect(callback).toHaveBeenCalled();
    });

    it('should not execute when none of the multiple paths match', () => {
        Object.defineProperty(window, 'location', {
            value: {pathname: '/unknown/path'},
            writable: true,
        });
        const callback = vi.fn();
        Component.page(['/admin/*', '/user/*', '/guest/*'], callback);
        expect(callback).not.toHaveBeenCalled();
    })
});

