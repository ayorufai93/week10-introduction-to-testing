import{describe, test, expect} from 'vitest'
import { multiply } from '../function.js/multiply.js'

describe('multiply function', () => {
    test('should return the product of two numbers', () => {
        expect(multiply(2, 3)).toBe(6);
    })
    test('should return the product of two numbers', () => {
        expect(multiply(4, 5)).toBe(20);
    })
})