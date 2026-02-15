import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';

console.log('Add:', add(5, 6));
console.log('Subtract:', subtract(10, 4));

console.log('Uppercase:', toUpperCase('Cyber'));
console.log('Lowercase:', toLowerCase('Punk'));

console.log('Multiply:', multiply(4, 5));

console.log('Max:', findMax([1, 2, 3, 4, 5]));
console.log('Reversed:', reverseArray([1, 2, 3]));

addAndLogUpper(10, 20);

const numbers = [3, 9, 12, 6];

const maxNumber = findMax(numbers);
const multipliedValue = multiply(maxNumber, 3);
const finalResult = toUpperCase(multipliedValue.toString());

console.log('Final Challenge Result:', finalResult);