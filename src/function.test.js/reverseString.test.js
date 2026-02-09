import{describe, test, expect} from 'vitest'
import { reverseString } from '../function.js/reverseString'

describe('reverseString function', () => {
    test('should return the reversed string', () => {
        expect(reverseString("welcome")).toBe("emoclew");
    })
    test('should return the reversed string', () => {
        expect(reverseString("hi")).toBe("ih");
    })
})