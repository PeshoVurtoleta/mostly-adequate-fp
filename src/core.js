/**
 * @zakkster/mostly-adequate-fp — Core
 * CC BY-SA 4.0 | Derived from Professor Frisby's Mostly Adequate Guide
 * https://github.com/MostlyAdequate/mostly-adequate-guide
 */

export function curryN(arity, fn) {
    return function curried(...args) {
        if (args.length >= arity) return fn.apply(this, args);
        return function (...nextArgs) {
            return curried.apply(this, args.concat(nextArgs));
        };
    };
}

export function curry(fn) {
    return curryN(fn.length, fn);
}

export function partial(fn, ...presetArgs) {
    return function (...laterArgs) {
        return fn.apply(this, presetArgs.concat(laterArgs));
    };
}

export function compose(...fns) {
    const len = fns.length;
    if (len === 0) return (arg) => arg;
    if (len === 1) return fns[0];
    for (let i = 0; i < len; i++) {
        if (typeof fns[i] !== 'function') throw new TypeError(`compose: argument ${i} is not a function`);
    }
    return function (...args) {
        let i = len - 1;
        let result = fns[i].apply(this, args);
        while (i--) result = fns[i].call(this, result);
        return result;
    };
}

export function pipe(...fns) {
    const len = fns.length;
    if (len === 0) return (arg) => arg;
    if (len === 1) return fns[0];
    for (let i = 0; i < len; i++) {
        if (typeof fns[i] !== 'function') throw new TypeError(`pipe: argument ${i} is not a function`);
    }
    return function (...args) {
        let i = 0;
        let result = fns[i].apply(this, args);
        while (++i < len) result = fns[i].call(this, result);
        return result;
    };
}

export const trace = curry((tag, x) => {
    console.log(tag, x);
    return x;
});
