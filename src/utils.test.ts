import { expect, test, describe } from "vitest";

// Example utility function to test
const add = (a: number, b: number): number => a + b;
const multiply = (a: number, b: number): number => a * b;

describe("Math Utilities", () => {
  test("adds 1 + 2 to equal 3", () => {
    expect(add(1, 2)).toBe(3);
  });

  test("multiplies 3 * 4 to equal 12", () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test("handles negative numbers", () => {
    expect(add(-1, -2)).toBe(-3);
    expect(multiply(-2, 3)).toBe(-6);
  });

  test("handles zero", () => {
    expect(add(0, 5)).toBe(5);
    expect(multiply(0, 5)).toBe(0);
  });
});
