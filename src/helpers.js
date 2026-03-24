/**
 * @zakkster/mostly-adequate-fp — Helpers
 * CC BY-SA 4.0 | Derived from Professor Frisby's Mostly Adequate Guide
 *
 * Curried, data-last utilities for pure functional composition.
 */

import { curry } from './core.js';
import { Maybe } from './data.js';

// ═══════════════════════════════════════════════════════════
//  POLYMORPHIC FUNCTOR OPERATIONS
// ═══════════════════════════════════════════════════════════

/** Maps a function over any Functor (Array, Maybe, Either, Task, IO). */
export const map = curry((fn, f) => f.map(fn));

/** Chains (flatMaps) a function over any Monad. */
export const chain = curry((fn, m) => m.chain(fn));

// ═══════════════════════════════════════════════════════════
//  OBJECT OPERATIONS
// ═══════════════════════════════════════════════════════════

/** Pluck a property from an object. */
export const prop = curry((p, obj) => obj[p]);

/**
 * Safely pluck a property, returning a Maybe.
 * Returns Nothing for null/undefined objects or missing keys.
 */
export const safeProp = curry((p, obj) =>
    (obj === null || obj === undefined || obj[p] === undefined)
        ? Maybe.of(null)
        : Maybe.of(obj[p])
);

/** Strict equality. */
export const eq = curry((a, b) => a === b);

// ═══════════════════════════════════════════════════════════
//  LIST OPERATIONS
// ═══════════════════════════════════════════════════════════

export const filter = curry((fn, xs) => xs.filter(fn));
export const reduce = curry((fn, init, xs) => xs.reduce(fn, init));
export const concat = curry((a, b) => a.concat(b));
export const join = curry((separator, xs) => xs.join(separator));
export const sortBy = curry((fn, xs) => xs.slice().sort((a, b) => fn(a) - fn(b)));
export const take = curry((n, xs) => xs.slice(0, n));
export const drop = curry((n, xs) => xs.slice(n));

export const head = (xs) => xs[0];
export const last = (xs) => xs[xs.length - 1];
export const tail = (xs) => xs.slice(1);
export const init = (xs) => xs.slice(0, -1);
export const length = (xs) => xs.length;

/** Pure reverse (native .reverse() mutates). */
export const reverse = (xs) => xs.slice().reverse();

// ═══════════════════════════════════════════════════════════
//  STRING OPERATIONS
// ═══════════════════════════════════════════════════════════

export const match = curry((re, str) => str.match(re));
export const replace = curry((re, rpl, str) => str.replace(re, rpl));
export const split = curry((sep, str) => str.split(sep));
export const trim = (str) => str.trim();
export const toLowerCase = (str) => str.toLowerCase();
export const toUpperCase = (str) => str.toUpperCase();

/** Check if string/array contains a value. */
export const includes = curry((substr, xs) => xs.includes(substr));
