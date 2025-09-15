import {describe, expect, it, vi} from 'vitest';
import * as Component from '../src';

describe('visible', () => {
    it('executes the callback when the element becomes visible', () => {
        const callback = vi.fn();
        const div = document.createElement('div');
        div.style.height = '100px';
        div.style.overflow = 'auto';
        document.body.appendChild(div);

        const target = document.createElement('div');
        target.style.height = '50px';
        target.style.marginTop = '150px';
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
        expect(callback).not.toHaveBeenCalled();
        instances[0].trigger(true);
        document.body.removeChild(div);
    });

    it('does not execute the callback if the element never becomes visible', () => {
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

    it('does not execute the callback if the element is null', () => {
        const callback = vi.fn();
        Component.visible(null as any, callback);
        expect(callback).not.toHaveBeenCalled();
    });

    it('does not execute the callback if callback is not a function', () => {
        const div = document.createElement('div');
        Component.visible(div, null as any);
    });

    it('disconnects observer after callback is called', () => {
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

    it('does not call callback multiple times if visible is triggered more than once', () => {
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

    it('does not call callback if entries is empty or undefined', () => {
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

    it('executes the callback when any element in the array becomes visible', () => {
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
        instances[0].trigger(true);
        expect(callback).toHaveBeenCalledTimes(1);
        document.body.removeChild(div);
    });

    it('does not execute the callback if none of the array elements become visible', () => {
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
        instances[0].trigger(false);
        instances[1].trigger(false);
        expect(callback).not.toHaveBeenCalled();
        document.body.removeChild(div);
    });

    it('calls callback only once if multiple elements become visible', () => {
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
        instances[0].trigger(true);
        instances[1].trigger(true);
        expect(callback).toHaveBeenCalledTimes(1);
        document.body.removeChild(div);
    });
});