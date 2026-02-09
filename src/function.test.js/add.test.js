import{describe,test,expect} from 'vitest'
import { add } from '../function.js/add.js'

describe('add function', () => {
    test('should return the sum of two numbers', () => {
        expect(add(2, 3)).toBe(5);
    })

    test('should return sum of two numbers',()=>{
        expect(add(3,4)).toBe(7);
    })
})