// @zakkster/mostly-adequate-fp — Data Types

/** The simplest container. Box a value, map over it. */
export declare class Identity<T> {
    $value: T;
    constructor(x: T);
    static of<T>(x: T): Identity<T>;
    map<U>(fn: (x: T) => U): Identity<U>;
    chain<U>(fn: (x: T) => Identity<U>): Identity<U>;
    ap<U>(other: Identity<U>): Identity<any>;
    inspect(): string;
}

/** Null-check elimination. Just(x) or Nothing. */
export declare class Maybe<T> {
    $value: T | null | undefined;
    constructor(x: T | null | undefined);
    static of<T>(x: T | null | undefined): Maybe<T>;
    /** Lifts a nullable value: null/undefined → Nothing, else → Just(x). */
    static fromNullable<T>(x: T | null | undefined): Maybe<T>;
    readonly isNothing: boolean;
    map<U>(fn: (x: T) => U): Maybe<U>;
    chain<U>(fn: (x: T) => Maybe<U>): Maybe<U>;
    ap<U>(other: Maybe<U>): Maybe<any>;
    /** Extract value or return default. */
    getOrElse<U>(defaultVal: U): T | U;
    inspect(): string;
}

/** Left side of Either. Represents failure. Short-circuits all operations. */
export declare class Left<T> {
    $value: T;
    constructor(x: T);
    static of<T>(x: T): Left<T>;
    map(fn?: any): Left<T>;
    chain(fn?: any): Left<T>;
    ap(other?: any): Left<T>;
    inspect(): string;
}

/** Right side of Either. Represents success. Applies all operations. */
export declare class Right<T> {
    $value: T;
    constructor(x: T);
    static of<T>(x: T): Right<T>;
    map<U>(fn: (x: T) => U): Right<U>;
    chain<U>(fn: (x: T) => Right<U> | Left<any>): Right<U> | Left<any>;
    ap<U>(other: Right<U> | Left<U>): Right<any> | Left<any>;
    inspect(): string;
}

export declare const Either: {
    of: typeof Right.of;
    /** null/undefined → Left, else → Right. */
    fromNullable<T>(x: T | null | undefined): Left<null | undefined> | Right<T>;
};

/**
 * Extract value from an Either.
 * @param f - Handler for Left
 * @param g - Handler for Right
 */
export declare function either<L, R, A, B>(
    f: (x: L) => A,
    g: (x: R) => B
): (e: Left<L> | Right<R>) => A | B;

/** Synchronous side-effect isolation. Lazy until .run(). */
export declare class IO<T> {
    unsafePerformIO: () => T;
    constructor(unsafe: () => T);
    static of<T>(x: T): IO<T>;
    map<U>(fn: (x: T) => U): IO<U>;
    chain<U>(fn: (x: T) => IO<U>): IO<U>;
    ap<U>(other: IO<U>): IO<any>;
    /** Ergonomic alias for unsafePerformIO(). */
    run(): T;
    inspect(): string;
}

/**
 * Asynchronous side-effect isolation. Lazy until .fork().
 * @param fork - (reject: (err: any) => void, resolve: (val: T) => void) => void
 */
export declare class Task<T> {
    fork: (reject: (err: any) => void, resolve: (val: T) => void) => void;
    constructor(fork: (reject: (err: any) => void, resolve: (val: T) => void) => void);
    static of<T>(x: T): Task<T>;
    static rejected<T = any>(x: any): Task<T>;
    map<U>(fn: (x: T) => U): Task<U>;
    /** Transform the error channel. */
    mapRejected(fn: (err: any) => any): Task<T>;
    chain<U>(fn: (x: T) => Task<U>): Task<U>;
    /** Applicative: this holds a function, other holds a value. */
    ap<U>(other: Task<U>): Task<any>;
    inspect(): string;
}
