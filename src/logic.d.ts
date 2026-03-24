// @zakkster/mostly-adequate-fp — Logic Types

/** Functional if/else. */
export declare const ifElse: {
    <T, A, B>(pred: (x: T) => boolean, onTrue: (x: T) => A, onFalse: (x: T) => B, x: T): A | B;
    <T, A, B>(pred: (x: T) => boolean, onTrue: (x: T) => A, onFalse: (x: T) => B): (x: T) => A | B;
    <T, A, B>(pred: (x: T) => boolean, onTrue: (x: T) => A): (onFalse: (x: T) => B) => (x: T) => A | B;
    (pred: (x: any) => boolean): (onTrue: (x: any) => any) => (onFalse: (x: any) => any) => (x: any) => any;
};

/** Run onTrue only if predicate passes; otherwise return x unchanged. */
export declare const when: {
    <T>(pred: (x: T) => boolean, onTrue: (x: T) => T, x: T): T;
    <T>(pred: (x: T) => boolean, onTrue: (x: T) => T): (x: T) => T;
    <T>(pred: (x: T) => boolean): (onTrue: (x: T) => T) => (x: T) => T;
};

/** Run onFalse only if predicate fails; otherwise return x unchanged. */
export declare const unless: {
    <T>(pred: (x: T) => boolean, onFalse: (x: T) => T, x: T): T;
    <T>(pred: (x: T) => boolean, onFalse: (x: T) => T): (x: T) => T;
    <T>(pred: (x: T) => boolean): (onFalse: (x: T) => T) => (x: T) => T;
};

/** Functional switch/case. Returns result of first matching [predicate, transformer] pair. */
export declare const cond: {
    <T, R>(pairs: Array<[(x: T) => boolean, (x: T) => R]>, x: T): R | undefined;
    <T, R>(pairs: Array<[(x: T) => boolean, (x: T) => R]>): (x: T) => R | undefined;
};

/** Logical NOT for a predicate function. */
export declare const complement: {
    <T>(pred: (x: T) => boolean, x: T): boolean;
    <T>(pred: (x: T) => boolean): (x: T) => boolean;
};

/** Logical AND — all predicates must pass. Short-circuits. */
export declare const allPass: {
    <T>(preds: Array<(x: T) => boolean>, x: T): boolean;
    <T>(preds: Array<(x: T) => boolean>): (x: T) => boolean;
};

/** Logical OR — any predicate must pass. Short-circuits. */
export declare const anyPass: {
    <T>(preds: Array<(x: T) => boolean>, x: T): boolean;
    <T>(preds: Array<(x: T) => boolean>): (x: T) => boolean;
};

/** Returns default if input is null, undefined, or NaN. */
export declare const defaultTo: {
    <T>(def: T, x: T | null | undefined): T;
    <T>(def: T): (x: T | null | undefined) => T;
};

/** Always returns true. */
export declare function T(): true;

/** Always returns false. */
export declare function F(): false;

/** Identity function. Returns argument unchanged. */
export declare function identity<T>(x: T): T;

/** Boolean negation. Useful in pipelines. */
export declare function not(x: any): boolean;
