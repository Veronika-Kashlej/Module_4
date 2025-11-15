declare module "stats" {
  export function getMaxIndex<T>(
    input: T[],
    comparator: (elem1: T, elem2: T) => number
  ): number;
  export function getMaxElement<T>(
    input: T[],
    comparator: (elem1: T, elem2: T) => number
  ): T | null;
  export function getMinIndex<T>(
    input: T[],
    comparator: (elem1: T, elem2: T) => number
  ): number;
  export function getMinElement<T>(
    input: T[],
    comparator: (elem1: T, elem2: T) => number
  ): T | null;
  export function getMedianIndex<T>(
    input: T[],
    comparator: (elem1: T, elem2: T) => number
  ): number;
  export function getMedianElement<T>(
    input: T[],
    comparator: (elem1: T, elem2: T) => number
  ): T | null;
  export function getAverageValue<T>(
    input: T[],
    comparator: (item: T) => number
  ): number | null;
}
