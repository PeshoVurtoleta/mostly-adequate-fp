/**
 * @zakkster/mostly-adequate-fp — Interop
 * CC BY-SA 4.0 | Derived from Professor Frisby's Mostly Adequate Guide
 *
 * Bridges between the imperative world (Promises, callbacks) and
 * the pure functional world (Tasks, IOs).
 */

import { Task, IO } from './data.js';

/**
 * Converts a function that returns a Promise into one that returns a lazy Task.
 * The network request / side effect does NOT execute until .fork() is called.
 *
 * @param {Function} promiseFn - A function that returns a Promise
 * @returns {Function} A function that returns a Task
 */
export const promiseToTask = (promiseFn) => (...args) =>
    new Task((reject, resolve) => {
        promiseFn(...args).then(resolve).catch(reject);
    });

/**
 * Converts a Task into a standard Promise.
 * WARNING: This executes the Task immediately!
 *
 * @param {Task} task
 * @returns {Promise}
 */
export const taskToPromise = (task) =>
    new Promise((resolve, reject) => task.fork(reject, resolve));

/**
 * Wraps a synchronous side-effecting function in an IO.
 * Useful for DOM reads, localStorage, etc.
 *
 * @param {Function} fn - The impure function
 * @returns {IO}
 */
export const ioOf = (fn) => new IO(fn);

/**
 * Creates a Task from a Node.js-style callback function (err, data).
 * @param {Function} nodeFn - (args..., callback) => void
 * @returns {Function} (...args) => Task
 */
export const nodeToTask = (nodeFn) => (...args) =>
    new Task((reject, resolve) => {
        nodeFn(...args, (err, data) => err ? reject(err) : resolve(data));
    });

/**
 * Creates a Task that resolves after `ms` milliseconds.
 * Useful for demos, teaching, and sequencing.
 * @param {number} ms
 * @returns {Task}
 */
export const delay = (ms) =>
    new Task((_, resolve) => setTimeout(resolve, ms));
