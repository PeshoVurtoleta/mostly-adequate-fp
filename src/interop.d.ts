// @zakkster/mostly-adequate-fp — Interop Types

import { Task, IO } from './data';

/**
 * Converts a function that returns a Promise into one that returns a lazy Task.
 * The side effect does NOT execute until .fork() is called.
 */
export declare function promiseToTask<A extends any[], T>(
    promiseFn: (...args: A) => Promise<T>
): (...args: A) => Task<T>;

/**
 * Converts a Task into a standard Promise.
 * WARNING: This executes the Task immediately!
 */
export declare function taskToPromise<T>(task: Task<T>): Promise<T>;

/** Wraps a synchronous side-effecting function in an IO. */
export declare function ioOf<T>(fn: () => T): IO<T>;

/**
 * Creates a Task from a Node.js-style callback function.
 * Callback signature: (err, data) => void
 */
export declare function nodeToTask<A extends any[], T>(
    nodeFn: (...args: [...A, (err: any, data: T) => void]) => void
): (...args: A) => Task<T>;

/**
 * Creates a Task that resolves after ms milliseconds.
 * Useful for demos, teaching, and sequencing.
 */
export declare function delay(ms: number): Task<void>;
