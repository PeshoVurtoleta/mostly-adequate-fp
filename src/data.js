/**
 * @zakkster/mostly-adequate-fp — Algebraic Data Types
 * CC BY-SA 4.0 | Derived from Professor Frisby's Mostly Adequate Guide
 *
 * Identity, Maybe, Either (Left/Right), IO, Task
 *
 * Each type implements: of, map, chain, ap, inspect
 * (Functor, Applicative, Monad interfaces)
 */

// ═══════════════════════════════════════════════════════════
//  IDENTITY: The simplest container. Box a value, map over it.
// ═══════════════════════════════════════════════════════════

export class Identity {
    constructor(x) { this.$value = x; }
    static of(x) { return new Identity(x); }
    map(fn) { return Identity.of(fn(this.$value)); }
    chain(fn) { return fn(this.$value); }
    ap(other) { return other.map(this.$value); }
    inspect() { return `Identity(${this.$value})`; }
}

// ═══════════════════════════════════════════════════════════
//  MAYBE: Null-check elimination
// ═══════════════════════════════════════════════════════════

export class Maybe {
    constructor(x) { this.$value = x; }
    static of(x) { return new Maybe(x); }

    /**
     * Lifts a nullable value into a Maybe.
     * Returns Nothing for null/undefined, Just(x) otherwise.
     */
    static fromNullable(x) {
        return (x === null || x === undefined) ? Maybe.of(null) : Maybe.of(x);
    }

    get isNothing() {
        return this.$value === null || this.$value === undefined;
    }

    map(fn) { return this.isNothing ? this : Maybe.of(fn(this.$value)); }
    chain(fn) { return this.isNothing ? this : fn(this.$value); }
    ap(other) { return this.isNothing ? this : other.map(this.$value); }

    /**
     * Extracts the value or returns a default.
     * @param {*} defaultVal
     * @returns {*}
     */
    getOrElse(defaultVal) {
        return this.isNothing ? defaultVal : this.$value;
    }

    inspect() { return this.isNothing ? 'Nothing' : `Just(${this.$value})`; }
}

// ═══════════════════════════════════════════════════════════
//  EITHER: Pure Error Handling / Branching
// ═══════════════════════════════════════════════════════════

export class Left {
    constructor(x) { this.$value = x; }
    static of(x) { return new Left(x); }
    map() { return this; }
    chain() { return this; }
    ap() { return this; }
    inspect() { return `Left(${this.$value})`; }
}

export class Right {
    constructor(x) { this.$value = x; }
    static of(x) { return new Right(x); }
    map(fn) { return Right.of(fn(this.$value)); }
    chain(fn) { return fn(this.$value); }
    ap(other) { return other.map(this.$value); }
    inspect() { return `Right(${this.$value})`; }
}

export const Either = {
    of: Right.of,
    fromNullable: (x) =>
        (x === null || x === undefined) ? Left.of(x) : Right.of(x),
};

/**
 * Extracts the value from an Either.
 * @param {Function} f - Handler for Left
 * @param {Function} g - Handler for Right
 * @returns {Function} (e: Left|Right) => any
 */
export const either = (f, g) => (e) =>
    e instanceof Left ? f(e.$value) : g(e.$value);

// ═══════════════════════════════════════════════════════════
//  IO: Synchronous Side-Effect Isolation
// ═══════════════════════════════════════════════════════════

export class IO {
    constructor(unsafe) { this.unsafePerformIO = unsafe; }
    static of(x) { return new IO(() => x); }
    map(fn) { return new IO(() => fn(this.unsafePerformIO())); }
    chain(fn) { return new IO(() => fn(this.unsafePerformIO()).unsafePerformIO()); }
    ap(other) { return new IO(() => this.unsafePerformIO()(other.unsafePerformIO())); }

    /** Ergonomic alias for unsafePerformIO(). */
    run() { return this.unsafePerformIO(); }
    inspect() { return 'IO(?)'; }
}

// ═══════════════════════════════════════════════════════════
//  TASK: Asynchronous Side-Effect Isolation (Lazy Promise)
// ═══════════════════════════════════════════════════════════

export class Task {
    constructor(fork) { this.fork = fork; }
    static of(x) { return new Task((_, resolve) => resolve(x)); }
    static rejected(x) { return new Task((reject) => reject(x)); }

    map(fn) {
        return new Task((reject, resolve) =>
            this.fork(reject, (x) => resolve(fn(x)))
        );
    }

    /** Transform the error channel. */
    mapRejected(fn) {
        return new Task((reject, resolve) =>
            this.fork((err) => reject(fn(err)), resolve)
        );
    }

    chain(fn) {
        return new Task((reject, resolve) =>
            this.fork(reject, (x) => fn(x).fork(reject, resolve))
        );
    }

    /** Applicative: this holds a function, other holds a value. */
    ap(other) {
        return this.chain((fn) => other.map(fn));
    }

    inspect() { return 'Task(?)'; }
}
