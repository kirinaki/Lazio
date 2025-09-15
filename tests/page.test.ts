import {describe, expect, it, vi} from 'vitest';
import * as Component from '../src';

describe('page', () => {
    it('ejecuta el callback si la ruta coincide', () => {
        // Simula window.location.pathname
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

});

