// @zakkster/mostly-adequate-fp — Helpers Types

import { Maybe } from './data';

/** Maps a function over any Functor (Array, Maybe, Either, Task, IO). */
export declare const map: {
    <T, U>(fn: (x: T) => U, f: T[]): U[];
    <T, U>(fn: (x: T) => U): (f: T[]) => U[];
    (fn: (x: any) => any, f: any): any;
    (fn: (x: any) => any): (f: any) => any;
};

/** Chains (flatMaps) a function over any Monad. */
export declare const chain: {
    (fn: (x: any) => any, m: any): any;
    (fn: (x: any) => any): (m: any) => any;
};

/** Pluck a property from an object. */
export declare const prop: {
    <K extends string>(p: K, obj: Record<K, any>): any;
    <K extends string>(p: K): (obj: Record<K, any>) => any;
};

/** Safely pluck a property, returning a Maybe. */
export declare const safeProp: {
    (p: string, obj: any): Maybe<any>;
    (p: string): (obj: any) => Maybe<any>;
};

/** Strict equality. */
export declare const eq: {
    <T>(a: T, b: T): boolean;
    <T>(a: T): (b: T) => boolean;
};

export declare const filter: {
    <T>(fn: (x: T) => boolean, xs: T[]): T[];
    <T>(fn: (x: T) => boolean): (xs: T[]) => T[];
};

export declare const reduce: {
    <T, U>(fn: (acc: U, x: T) => U, init: U, xs: T[]): U;
    <T, U>(fn: (acc: U, x: T) => U, init: U): (xs: T[]) => U;
    <T, U>(fn: (acc: U, x: T) => U): (init: U) => (xs: T[]) => U;
};

export declare const concat: {
    <T>(a: T[], b: T[]): T[];
    <T>(a: T[]): (b: T[]) => T[];
    (a: string, b: string): string;
    (a: string): (b: string) => string;
};

export declare const join: {
    (separator: string, xs: string[]): string;
    (separator: string): (xs: string[]) => string;
};

export declare const sortBy: {
    <T>(fn: (x: T) => number, xs: T[]): T[];
    <T>(fn: (x: T) => number): (xs: T[]) => T[];
};

export declare const take: {
    <T>(n: number, xs: T[]): T[];
    <T>(n: number): (xs: T[]) => T[];
};

export declare const drop: {
    <T>(n: number, xs: T[]): T[];
    <T>(n: number): (xs: T[]) => T[];
};

export declare function head<T>(xs: T[]): T | undefined;
export declare function last<T>(xs: T[]): T | undefined;
export declare function tail<T>(xs: T[]): T[];
export declare function init<T>(xs: T[]): T[];
export declare function length(xs: any[] | string): number;
export declare function reverse<T>(xs: T[]): T[];

export declare const match: {
    (re: RegExp, str: string): RegExpMatchArray | null;
    (re: RegExp): (str: string) => RegExpMatchArray | null;
};

export declare const replace: {
    (re: RegExp | string, rpl: string, str: string): string;
    (re: RegExp | string, rpl: string): (str: string) => string;
    (re: RegExp | string): (rpl: string) => (str: string) => string;
};

export declare const split: {
    (sep: string | RegExp, str: string): string[];
    (sep: string | RegExp): (str: string) => string[];
};

export declare function trim(str: string): string;
export declare function toLowerCase(str: string): string;
export declare function toUpperCase(str: string): string;

/** Check if string/array contains a value. */
export declare const includes: {
    <T>(substr: T, xs: T[] | string): boolean;
    <T>(substr: T): (xs: T[] | string) => boolean;
};
