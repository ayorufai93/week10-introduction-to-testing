import{describe,test, expect} from 'vitest'
import { divide } from '../function.js/divide.js'

describe('Returns quotient (null if b = 0)', () => {
    test('should return null when dividing by zero', () => {
        expect(divide(5, 0)).toBe();
    })
})