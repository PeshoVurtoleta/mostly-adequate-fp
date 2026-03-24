/**
 * @zakkster/mostly-adequate-fp — Logic
 * CC BY-SA 4.0 | Derived from Professor Frisby's Mostly Adequate Guide
 *
 * Pure functional branching, predicates, and logical operators.
 */

import { curry } from './core.js';

// ═══════════════════════════════════════════════════════════
//  BRANCHING
// ═══════════════════════════════════════════════════════════

/** Functional if/else. */
export const ifElse = curry((pred, onTrue, onFalse, x) =>
    pred(x) ? onTrue(x) : onFalse(x)
);

/** Run onTrue only if predicate passes; otherwise return x unchanged. */
export const when = curry((pred, onTrue, x) =>
    pred(x) ? onTrue(x) : x
);

/** Run onFalse only if predicate fails; otherwise return x unchanged. */
export const unless = curry((pred, onFalse, x) =>
    pred(x) ? x : onFalse(x)
);

/**
 * Functional switch/case.
 * Takes [predicate, transformer] pairs. Returns the first match.
 */
export const cond = curry((pairs, x) => {
    for (let i = 0; i < pairs.length; i++) {
        if (pairs[i][0](x)) return pairs[i][1](x);
    }
    return undefined;
});

// ═══════════════════════════════════════════════════════════
//  PREDICATES & BOOLEAN LOGIC
// ═══════════════════════════════════════════════════════════

/** Logical NOT for a predicate function. */
export const complement = curry((pred, x) => !pred(x));

/** Logical AND — all predicates must pass. Short-circuits. */
export const allPass = curry((preds, x) => {
    for (let i = 0; i < preds.length; i++) {
        if (!preds[i](x)) return false;
    }
    return true;
});

/** Logical OR — any predicate must pass. Short-circuits. */
export const anyPass = curry((preds, x) => {
    for (let i = 0; i < preds.length; i++) {
        if (preds[i](x)) return true;
    }
    return false;
});

// ═══════════════════════════════════════════════════════════
//  SAFETY / CONSTANTS
// ═══════════════════════════════════════════════════════════

/** Returns default if input is null, undefined, or NaN. */
export const defaultTo = curry((def, x) =>
    (x === null || x === undefined || Number.isNaN(x)) ? def : x
);

/** Always returns true. Useful as a fallback predicate. */
export const T = () => true;

/** Always returns false. */
export const F = () => false;

/** Identity function. Returns its argument unchanged. */
export const identity = (x) => x;

/** Boolean negation. Useful in pipelines: pipe(someCheck, not) */
export const not = (x) => !x;
