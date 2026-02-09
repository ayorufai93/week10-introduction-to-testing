import { describe,test, expect } from "vitest"
import { subtract } from "../function.js/subtract"

describe('subtract function', () => {
    test('should return the difference of two numbers', () => {
        expect(subtract(5, 2)).toBe(3);
        })

    test('should return the difference of two numbers', () => {
        expect(subtract(10, 4)).toBe(6);
})
})