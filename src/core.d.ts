// @zakkster/mostly-adequate-fp — Core Types

/** Curry a function to its detected arity (fn.length). */
export declare function curry<F extends (...args: any[]) => any>(fn: F): Curried<F>;

/** Curry a function to an explicit arity. Use when fn has default params. */
export declare function curryN<F extends (...args: any[]) => any>(arity: number, fn: F): Curried<F>;

/** Bind preset arguments without further currying. */
export declare function partial<T extends any[], R>(fn: (...args: T) => R, ...presetArgs: Partial<T>): (...laterArgs: any[]) => R;

/**
 * Right-to-left function composition.
 * Throws TypeError if any argument is not a function.
 */
export declare function compose<A, B>(f: (a: A) => B): (a: A) => B;
export declare function compose<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C;
export declare function compose<A, B, C, D>(f: (c: C) => D, g: (b: B) => C, h: (a: A) => B): (a: A) => D;
export declare function compose(...fns: Array<(x: any) => any>): (x: any) => any;

/**
 * Left-to-right function composition.
 * Throws TypeError if any argument is not a function.
 */
export declare function pipe<A, B>(f: (a: A) => B): (a: A) => B;
export declare function pipe<A, B, C>(f: (a: A) => B, g: (b: B) => C): (a: A) => C;
export declare function pipe<A, B, C, D>(f: (a: A) => B, g: (b: B) => C, h: (c: C) => D): (a: A) => D;
export declare function pipe(...fns: Array<(x: any) => any>): (x: any) => any;

/** Log tag + value, return value unchanged. */
export declare const trace: {
    (tag: string, x: any): any;
    (tag: string): (x: any) => any;
};

// Internal helper type for curry
type Curried<F extends (...args: any[]) => any> =
    F extends (...args: infer A) => infer R
        ? A extends [infer A1, ...infer Rest]
            ? Rest extends []
                ? (a: A1) => R
                : (a: A1) => Curried<(...args: Rest) => R> & ((...args: [A1, ...Rest]) => R)
            : F
        : F;
