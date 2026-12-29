import { describe, expect, it } from 'vitest';
import { clamp, safeDivide } from '../src';
import { percentOf, toNumber } from '../src/number.js';

describe('safeDivide', () => {
  it('should return the correct quotient for positive numbers', () => {
    expect(safeDivide(6, 2)).toBe(3);
  });

  it('should return the correct quotient for negative numbers', () => {
    expect(safeDivide(-10, 2)).toBe(-5);
    expect(safeDivide(10, -2)).toBe(-5);
    expect(safeDivide(-10, -2)).toBe(5);
  });

  it('should return the correct quotient for fractional numbers', () => {
    expect(safeDivide(1, 4)).toBe(0.25);
    expect(safeDivide(0.5, 0.1)).toBe(5);
  });

  it('should return 0 when the denominator is 0 (and numerator is non-zero)', () => {
    expect(safeDivide(1, 0)).toBe(0);
    expect(safeDivide(123, 0)).toBe(0);
    expect(safeDivide(-5, 0)).toBe(0);
  });

  it('should return 0 when both numerator and denominator are 0', () => {
    expect(safeDivide(0, 0)).toBe(0);
  });

  it('should return 0 when the numerator is 0 (and denominator is non-zero)', () => {
    expect(safeDivide(0, 1)).toBe(0);
    expect(safeDivide(0, 100)).toBe(0);
    expect(safeDivide(0, -5)).toBe(0);
  });

  // @isTestExample Handling NaN
  it('should return 0 if one of the numbers is NaN', () => {
    expect(safeDivide(NaN, 1)).toBe(0);
    expect(safeDivide(NaN, 0)).toBe(0);
    expect(safeDivide(NaN, NaN)).toBe(0);
    expect(safeDivide(NaN, Infinity)).toBe(0);
    expect(safeDivide(1, NaN)).toBe(0);
    expect(safeDivide(0, NaN)).toBe(0);
    expect(safeDivide(Infinity, NaN)).toBe(0);
    expect(safeDivide(NaN, NaN)).toBe(0);
  });

  // @isTestExample Handling Infinity
  it('should return 0 if one of the numbers is infinity', () => {
    expect(safeDivide(Infinity, 2)).toBe(0);
    expect(safeDivide(-Infinity, 2)).toBe(0);
    expect(safeDivide(Infinity, 0)).toBe(0);
    expect(safeDivide(-Infinity, 0)).toBe(0);
    expect(safeDivide(Infinity, Infinity)).toBe(0);
    expect(safeDivide(Infinity, -Infinity)).toBe(0);
    expect(safeDivide(2, Infinity)).toBe(0);
    expect(safeDivide(2, -Infinity)).toBe(0);
    expect(safeDivide(0, Infinity)).toBe(0);
    expect(safeDivide(0, -Infinity)).toBe(0);
    expect(safeDivide(Infinity, Infinity)).toBe(0);
    expect(safeDivide(-Infinity, Infinity)).toBe(0);
    expect(safeDivide(Infinity, Infinity)).toBe(0);
    expect(safeDivide(Infinity, -Infinity)).toBe(0);
    expect(safeDivide(-Infinity, Infinity)).toBe(0);
    expect(safeDivide(-Infinity, -Infinity)).toBe(0);
  });

  // @isTestExample Handling null or undefined
  it('should return 0 if one of the inputs if null or undefined', () => {
    expect(safeDivide(null, 5)).toBe(0);
    expect(safeDivide(5, null)).toBe(0);
    expect(safeDivide(undefined, 5)).toBe(0);
    expect(safeDivide(5, undefined)).toBe(0);
  });
});

describe('clamp', () => {
  it('should return the value if it is within the range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(0, -5, 5)).toBe(0);
  });

  it('should return the min value if the value is below the range', () => {
    expect(clamp(-10, 0, 10)).toBe(0);
    expect(clamp(-6, -5, 5)).toBe(-5);
  });

  it('should return the max value if the value is above the range', () => {
    expect(clamp(20, 0, 10)).toBe(10);
    expect(clamp(6, -5, 5)).toBe(5);
  });

  it('should handle boundary values exactly', () => {
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });

  it('should work with floating point numbers', () => {
    expect(clamp(5.5, 0, 10)).toBe(5.5);
    expect(clamp(-1.5, -1, 1)).toBe(-1);
    expect(clamp(2.5, -1, 2)).toBe(2);
  });
});

describe('toNumber', () => {
  it('should convert valid number strings to numbers', () => {
    expect(toNumber('42')).toBe(42);
    expect(toNumber('3,14')).toBe(3.14);
    expect(toNumber('3.14')).toBe(3.14);
    expect(toNumber('-7')).toBe(-7);
  });

  it('should return NaN for invalid number strings', () => {
    expect(toNumber('abc')).toBeNaN();
    expect(toNumber('12a')).toBeNaN();
    expect(toNumber('')).toBeNaN();
  });

  it('should return a number for valid number inputs', () => {
    expect(toNumber(42)).toBe(42);
    expect(toNumber(-7)).toBe(-7);
    expect(toNumber(3.14)).toBe(3.14);
  });
});

describe('percentOf', () => {
  it('should return a percentage of two numbers', () => {
    expect(percentOf(1, 1)).toBe(100);
    expect(percentOf(50, 200)).toBe(25);
  });

  it('returns 100 when part equals whole', () => {
    expect(percentOf(100, 100)).toBe(100);
  });

  it('allows values above 100 when part exceeds whole', () => {
    expect(percentOf(150, 100)).toBe(150);
  });

  it('preserves negative sign when part is negative', () => {
    expect(percentOf(-25, 100)).toBe(-25);
  });

  it('should return 0 when a value is not a number', () => {
    // @ts-expect-error Testing the behavior with a string
    expect(percentOf(1, '1')).toBe(NaN);
    expect(percentOf()).toBe(NaN);
    expect(percentOf(1, null)).toBe(NaN);
    expect(percentOf(null, 1)).toBe(NaN);
    // @ts-expect-error Testing the behavior with an array
    expect(percentOf([], 100)).toBe(NaN);
    // @ts-expect-error Testing the behavior with an object
    expect(percentOf({}, 100)).toBe(NaN);
    // @ts-expect-error Testing the behavior with a boolean
    expect(percentOf(false, false)).toBe(NaN);
    expect(percentOf(1)).toBe(NaN);
  });
});
