import {describe, expect, it, vi} from 'vitest';
import * as Component from '../src';

describe('visible', () => {
    it('should execute the callback when the element becomes visible', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        div.style.height = '100px';
        div.style.overflow = 'auto';
        document.body.appendChild(div);

        const target = document.createElement('div');
        target.style.height = '50px';
        target.style.marginTop = '150px'; // Start outside the visible area
        div.appendChild(target);

        // Mock IntersectionObserver
        const observe = vi.fn();
        const unobserve = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        // Guardamos las instancias en una variable externa
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                unobserve,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });

        // Import the visible function aquí para asegurar que use el IntersectionObserver mockeado
        Component.visible(target, callback);

        // Inicialmente, el elemento no es visible
        expect(callback).not.toHaveBeenCalled();

        // Simula que el elemento se vuelve visible
        instances[0].trigger(true);

        // Limpieza
        document.body.removeChild(div);
    });

    it('should not execute the callback if the element never becomes visible', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target = document.createElement('div');
        div.appendChild(target);
        const observe = vi.fn();
        const unobserve = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                unobserve,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible(target, callback);
        instances[0].trigger(false);
        expect(callback).not.toHaveBeenCalled();
        document.body.removeChild(div);
    });

    it('should not execute the callback if element is null', () => {
        const callback = vi.fn();
        Component.visible(null as any, callback);
        expect(callback).not.toHaveBeenCalled();
    });

    it('should not execute the callback if callback is not a function', () => {
        const div = document.createElement('div');
        Component.visible(div, null as any);
        // No error esperado, solo que no se ejecute nada
    });

    it('should disconnect observer after callback is called', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target = document.createElement('div');
        div.appendChild(target);
        const observe = vi.fn();
        const unobserve = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                unobserve,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible(target, callback);
        instances[0].trigger(true);
        expect(disconnect).toHaveBeenCalled();
        document.body.removeChild(div);
    });

    it('should not call callback multiple times if visible is triggered more than once', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target = document.createElement('div');
        div.appendChild(target);
        const observe = vi.fn();
        const unobserve = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                unobserve,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible(target, callback);
        instances[0].trigger(true);
        instances[0].trigger(true);
        expect(callback).toHaveBeenCalledTimes(1);
        document.body.removeChild(div);
    });

    it('should not call callback if entries is empty or undefined', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target = document.createElement('div');
        div.appendChild(target);
        const observe = vi.fn();
        const unobserve = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                unobserve,
                disconnect,
                trigger: (entries: any) => {
                    cb(entries);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible(target, callback);
        instances[0].trigger([]);
        instances[0].trigger(undefined);
        expect(callback).not.toHaveBeenCalled();
        document.body.removeChild(div);
    });

    it('should execute the callback when any element in the array becomes visible', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target1 = document.createElement('div');
        const target2 = document.createElement('div');
        div.appendChild(target1);
        div.appendChild(target2);
        const observe = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible([target1, target2], callback);
        expect(callback).not.toHaveBeenCalled();
        instances[0].trigger(true); // target1 visible
        expect(callback).toHaveBeenCalledTimes(1);
        document.body.removeChild(div);
    });

    it('should not execute the callback if none of the array elements become visible', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target1 = document.createElement('div');
        const target2 = document.createElement('div');
        div.appendChild(target1);
        div.appendChild(target2);
        const observe = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible([target1, target2], callback);
        instances[0].trigger(false); // target1 not visible
        instances[1].trigger(false); // target2 not visible
        expect(callback).not.toHaveBeenCalled();
        document.body.removeChild(div);
    });

    it('should only call callback once if multiple elements become visible', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        document.body.appendChild(div);
        const target1 = document.createElement('div');
        const target2 = document.createElement('div');
        div.appendChild(target1);
        div.appendChild(target2);
        const observe = vi.fn();
        const disconnect = vi.fn();
        const instances: any[] = [];
        (window as any).IntersectionObserver = vi.fn((cb) => {
            const instance = {
                observe,
                disconnect,
                trigger: (isIntersecting: boolean) => {
                    cb([{isIntersecting}]);
                },
            };
            instances.push(instance);
            return instance;
        });
        Component.visible([target1, target2], callback);
        instances[0].trigger(true); // target1 visible
        instances[1].trigger(true); // target2 visible
        expect(callback).toHaveBeenCalledTimes(1);
        document.body.removeChild(div);
    });
});