import{describe, test, expect} from 'vitest'
import { findMax } from '../function.js/findMax.js'

describe('findMax function', () => {
    test('should return the largest number in the array', () => {
        expect(findMax([1,3,4,2])).toBe(4);
    })
    test('should return the largest number in the array', () => {
        expect(findMax([-1, -3, -4, -2])).toBe(-1);
    })
})