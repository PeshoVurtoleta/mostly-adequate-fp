import { describe, it, expect, vi } from 'vitest';
import {
    curry, curryN, partial, compose, pipe, trace,
    Identity, Maybe, Left, Right, Either, either, IO, Task,
    map, chain, prop, safeProp, eq, filter, reduce, concat, join,
    head, last, tail, reverse, split, toLowerCase, toUpperCase,
    ifElse, when, unless, cond, complement, allPass, anyPass,
    defaultTo, T, F, identity,
    promiseToTask, taskToPromise,
} from './src/index.js';

// ═══════════════════════════════════════════════════════════
//  CORE
// ═══════════════════════════════════════════════════════════

describe('core', () => {
    describe('curry', () => {
        const add = curry((a, b) => a + b);
        it('returns result when fully applied', () => expect(add(1, 2)).toBe(3));
        it('returns function when partially applied', () => expect(add(1)(2)).toBe(3));
        it('handles zero-arg call', () => expect(add()(1)(2)).toBe(3));
    });

    describe('curryN', () => {
        const add3 = curryN(3, (a, b, c) => a + b + c);
        it('respects explicit arity', () => expect(add3(1)(2)(3)).toBe(6));
        it('accepts multiple args at once', () => expect(add3(1, 2)(3)).toBe(6));
    });

    describe('partial', () => {
        const greet = (g, t, n) => `${g}, ${t} ${n}!`;
        const hello = partial(greet, 'Hello', 'Dr.');
        it('binds preset args', () => expect(hello('Smith')).toBe('Hello, Dr. Smith!'));
    });

    describe('compose', () => {
        const double = x => x * 2;
        const inc = x => x + 1;
        it('applies right-to-left', () => expect(compose(double, inc)(3)).toBe(8));
        it('single fn returns itself', () => expect(compose(double)(5)).toBe(10));
        it('empty returns identity', () => expect(compose()(42)).toBe(42));
    });

    describe('pipe', () => {
        const double = x => x * 2;
        const inc = x => x + 1;
        it('applies left-to-right', () => expect(pipe(inc, double)(3)).toBe(8));
    });

    describe('trace', () => {
        it('returns value unchanged', () => {
            vi.spyOn(console, 'log').mockImplementation(() => {});
            expect(trace('tag', 42)).toBe(42);
            expect(console.log).toHaveBeenCalledWith('tag', 42);
            console.log.mockRestore();
        });
    });
});

// ═══════════════════════════════════════════════════════════
//  DATA — Identity
// ═══════════════════════════════════════════════════════════

describe('Identity', () => {
    it('of wraps a value', () => expect(Identity.of(5).$value).toBe(5));
    it('map transforms', () => expect(Identity.of(5).map(x => x * 2).$value).toBe(10));
    it('chain unwraps', () => expect(Identity.of(5).chain(x => Identity.of(x + 1)).$value).toBe(6));
    it('inspect', () => expect(Identity.of(5).inspect()).toBe('Identity(5)'));
    it('functor law: identity', () => {
        const m = Identity.of(5);
        expect(m.map(x => x).$value).toBe(m.$value);
    });
});

// ═══════════════════════════════════════════════════════════
//  DATA — Maybe
// ═══════════════════════════════════════════════════════════

describe('Maybe', () => {
    it('Just maps', () => expect(Maybe.of(5).map(x => x * 2).$value).toBe(10));
    it('Nothing skips map', () => expect(Maybe.of(null).map(x => x * 2).isNothing).toBe(true));
    it('chain with Just', () => expect(Maybe.of(5).chain(x => Maybe.of(x + 1)).$value).toBe(6));
    it('chain with Nothing', () => expect(Maybe.of(null).chain(x => Maybe.of(x + 1)).isNothing).toBe(true));
    it('fromNullable: null → Nothing', () => expect(Maybe.fromNullable(null).isNothing).toBe(true));
    it('fromNullable: value → Just', () => expect(Maybe.fromNullable(42).$value).toBe(42));
    it('getOrElse on Nothing', () => expect(Maybe.of(null).getOrElse('default')).toBe('default'));
    it('getOrElse on Just', () => expect(Maybe.of(42).getOrElse('default')).toBe(42));
    it('inspect Just', () => expect(Maybe.of(5).inspect()).toBe('Just(5)'));
    it('inspect Nothing', () => expect(Maybe.of(null).inspect()).toBe('Nothing'));
});

// ═══════════════════════════════════════════════════════════
//  DATA — Either
// ═══════════════════════════════════════════════════════════

describe('Either', () => {
    it('Right maps', () => expect(Right.of(5).map(x => x * 2).$value).toBe(10));
    it('Left short-circuits map', () => expect(Left.of('err').map(x => x * 2).$value).toBe('err'));
    it('Right chains', () => expect(Right.of(5).chain(x => Right.of(x + 1)).$value).toBe(6));
    it('Left short-circuits chain', () => expect(Left.of('err').chain(x => Right.of(x)).$value).toBe('err'));
    it('Either.of creates Right', () => expect(Either.of(5) instanceof Right).toBe(true));
    it('fromNullable: null → Left', () => expect(Either.fromNullable(null) instanceof Left).toBe(true));
    it('fromNullable: value → Right', () => expect(Either.fromNullable(5) instanceof Right).toBe(true));
    it('either extracts Left', () => expect(either(x => x + '!', x => x)(Left.of('err'))).toBe('err!'));
    it('either extracts Right', () => expect(either(x => x, x => x * 2)(Right.of(5))).toBe(10));
});

// ═══════════════════════════════════════════════════════════
//  DATA — IO
// ═══════════════════════════════════════════════════════════

describe('IO', () => {
    it('defers execution', () => {
        let called = false;
        const io = new IO(() => { called = true; return 42; });
        expect(called).toBe(false);
        expect(io.run()).toBe(42);
        expect(called).toBe(true);
    });
    it('map composes without executing', () => {
        const io = IO.of(5).map(x => x * 2);
        expect(io.run()).toBe(10);
    });
    it('chain flattens', () => {
        const io = IO.of(5).chain(x => IO.of(x + 1));
        expect(io.run()).toBe(6);
    });
    it('inspect', () => expect(IO.of(5).inspect()).toBe('IO(?)'));
});

// ═══════════════════════════════════════════════════════════
//  DATA — Task
// ═══════════════════════════════════════════════════════════

describe('Task', () => {
    it('of resolves', () => new Promise(done => {
        Task.of(42).fork(() => {}, x => { expect(x).toBe(42); done(); });
    }));
    it('rejected rejects', () => new Promise(done => {
        Task.rejected('err').fork(x => { expect(x).toBe('err'); done(); }, () => {});
    }));
    it('map transforms resolved', () => new Promise(done => {
        Task.of(5).map(x => x * 2).fork(() => {}, x => { expect(x).toBe(10); done(); });
    }));
    it('mapRejected transforms error', () => new Promise(done => {
        Task.rejected('e').mapRejected(x => x + '!').fork(x => { expect(x).toBe('e!'); done(); }, () => {});
    }));
    it('chain sequences', () => new Promise(done => {
        Task.of(5).chain(x => Task.of(x + 1)).fork(() => {}, x => { expect(x).toBe(6); done(); });
    }));
    it('ap applies function to value', () => new Promise(done => {
        Task.of(x => x * 3).ap(Task.of(5)).fork(() => {}, x => { expect(x).toBe(15); done(); });
    }));
});

// ═══════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════

describe('helpers', () => {
    it('map over array', () => expect(map(x => x * 2, [1, 2, 3])).toEqual([2, 4, 6]));
    it('map over Maybe', () => expect(map(x => x * 2, Maybe.of(5)).$value).toBe(10));
    it('chain over Maybe', () => expect(chain(x => Maybe.of(x + 1), Maybe.of(5)).$value).toBe(6));
    it('prop extracts key', () => expect(prop('a', { a: 1 })).toBe(1));
    it('safeProp returns Just', () => expect(safeProp('a', { a: 1 }).$value).toBe(1));
    it('safeProp returns Nothing for missing', () => expect(safeProp('b', { a: 1 }).isNothing).toBe(true));
    it('safeProp handles null obj', () => expect(safeProp('a', null).isNothing).toBe(true));
    it('eq checks equality', () => { expect(eq(1, 1)).toBe(true); expect(eq(1, 2)).toBe(false); });
    it('filter', () => expect(filter(x => x > 2, [1, 2, 3, 4])).toEqual([3, 4]));
    it('reduce', () => expect(reduce((a, b) => a + b, 0, [1, 2, 3])).toBe(6));
    it('head/last/tail', () => {
        expect(head([1, 2, 3])).toBe(1);
        expect(last([1, 2, 3])).toBe(3);
        expect(tail([1, 2, 3])).toEqual([2, 3]);
    });
    it('reverse is pure', () => {
        const arr = [1, 2, 3];
        expect(reverse(arr)).toEqual([3, 2, 1]);
        expect(arr).toEqual([1, 2, 3]); // original untouched
    });
    it('split/join', () => {
        expect(split(' ', 'a b c')).toEqual(['a', 'b', 'c']);
        expect(join('-', ['a', 'b'])).toBe('a-b');
    });
    it('toLowerCase/toUpperCase', () => {
        expect(toLowerCase('HI')).toBe('hi');
        expect(toUpperCase('hi')).toBe('HI');
    });
});

// ═══════════════════════════════════════════════════════════
//  LOGIC
// ═══════════════════════════════════════════════════════════

describe('logic', () => {
    it('ifElse', () => {
        const classify = ifElse(x => x > 0, () => 'pos', () => 'neg');
        expect(classify(5)).toBe('pos');
        expect(classify(-1)).toBe('neg');
    });
    it('when', () => expect(when(x => x > 0, x => x * 2, 5)).toBe(10));
    it('when skips', () => expect(when(x => x > 0, x => x * 2, -1)).toBe(-1));
    it('unless', () => expect(unless(x => x > 0, x => -x, -5)).toBe(5));
    it('cond', () => {
        const fn = cond([
            [x => x < 0, () => 'negative'],
            [x => x === 0, () => 'zero'],
            [T, () => 'positive'],
        ]);
        expect(fn(-1)).toBe('negative');
        expect(fn(0)).toBe('zero');
        expect(fn(5)).toBe('positive');
    });
    it('complement', () => { const notPos = complement(x => x > 0); expect(notPos(-1)).toBe(true); });
    it('allPass', () => {
        const valid = allPass([x => x > 0, x => x < 10]);
        expect(valid(5)).toBe(true);
        expect(valid(15)).toBe(false);
    });
    it('anyPass', () => {
        const ok = anyPass([x => x === 0, x => x > 10]);
        expect(ok(0)).toBe(true);
        expect(ok(5)).toBe(false);
    });
    it('defaultTo', () => {
        expect(defaultTo(0, null)).toBe(0);
        expect(defaultTo(0, undefined)).toBe(0);
        expect(defaultTo(0, NaN)).toBe(0);
        expect(defaultTo(0, 42)).toBe(42);
    });
    it('identity', () => expect(identity(42)).toBe(42));
    it('T/F', () => { expect(T()).toBe(true); expect(F()).toBe(false); });
});

// ═══════════════════════════════════════════════════════════
//  INTEROP
// ═══════════════════════════════════════════════════════════

describe('interop', () => {
    it('promiseToTask resolves', () => new Promise(done => {
        const fetchMock = (x) => Promise.resolve(x * 2);
        promiseToTask(fetchMock)(5).fork(() => {}, x => { expect(x).toBe(10); done(); });
    }));
    it('promiseToTask rejects', () => new Promise(done => {
        const fetchMock = () => Promise.reject('fail');
        promiseToTask(fetchMock)().fork(x => { expect(x).toBe('fail'); done(); }, () => {});
    }));
    it('taskToPromise resolves', async () => {
        const result = await taskToPromise(Task.of(42));
        expect(result).toBe(42);
    });
    it('taskToPromise rejects', async () => {
        await expect(taskToPromise(Task.rejected('err'))).rejects.toBe('err');
    });
});

// ═══════════════════════════════════════════════════════════
//  COMPOSITION RECIPES (integration tests)
// ═══════════════════════════════════════════════════════════

describe('composition recipes', () => {
    it('getInitials pipeline', () => {
        const getInitial = compose(toUpperCase, head);
        const getInitials = compose(join(''), map(getInitial), split(' '));
        expect(getInitials('john doe')).toBe('JD');
    });

    it('safe property access', () => {
        const getName = compose(map(toUpperCase), safeProp('name'));
        expect(getName({ name: 'alice' }).$value).toBe('ALICE');
        expect(getName({}).isNothing).toBe(true);
    });

    it('Either error handling', () => {
        const parseJSON = (s) => {
            try { return Right.of(JSON.parse(s)); }
            catch (e) { return Left.of(e.message); }
        };
        const getName = compose(map(prop('name')), parseJSON);
        expect(getName('{"name":"zak"}').$value).toBe('zak');
        expect(getName('bad json') instanceof Left).toBe(true);
    });
});

// ═══════════════════════════════════════════════════════════
//  NEW ADDITIONS — includes, not, delay, compose validation
// ═══════════════════════════════════════════════════════════

import { includes, not, delay } from './src/index.js';

describe('new additions', () => {
    it('includes (string)', () => {
        expect(includes('lo', 'hello')).toBe(true);
        expect(includes('xyz', 'hello')).toBe(false);
    });
    it('includes (array)', () => {
        expect(includes(3, [1, 2, 3])).toBe(true);
        expect(includes(9, [1, 2, 3])).toBe(false);
    });
    it('includes is curried', () => {
        const hasA = includes('a');
        expect(hasA('abc')).toBe(true);
        expect(hasA('xyz')).toBe(false);
    });
    it('not negates', () => {
        expect(not(true)).toBe(false);
        expect(not(false)).toBe(true);
        expect(not(0)).toBe(true);
        expect(not('hello')).toBe(false);
    });
    it('compose throws on non-function', () => {
        expect(() => compose(x => x, 42)).toThrow(TypeError);
    });
    it('pipe throws on non-function', () => {
        expect(() => pipe(x => x, 'oops')).toThrow(TypeError);
    });
    it('delay resolves after timeout', () => new Promise(done => {
        const start = Date.now();
        delay(50).fork(() => {}, () => {
            expect(Date.now() - start).toBeGreaterThanOrEqual(40);
            done();
        });
    }));
});
