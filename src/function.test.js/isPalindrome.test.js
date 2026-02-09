import{describe,test,expect} from 'vitest';
import { isPalindrome } from '../function.js/isPalindrome.js'


describe('isPalindrome function', () => {
    test('should return true for a palindrome string', () => {
        expect(isPalindrome("wow")).toBe(true);
    })
    test('should return false for a non-palindrome string', () => {
        expect(isPalindrome("hello")).toBe(false);
    })
})