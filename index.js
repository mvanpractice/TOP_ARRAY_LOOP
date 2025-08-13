/*
* TOP Loops and Array : Foundation
* Take in an array.
* For every even number, it will triple it.
* Then it will sum all those even numbers.
 */
const ArrayNumbers = [1, 3, 2, 1, 5, 4, 6, 8, 3, 2];
const multiplier = 3;

/**
 * Traditional
 * @param {Array} numberArray 
 * @returns {Number} - Sum of all tripled even numbers
 */
function sumOfTripledEven(numberArray) {
    let result = 0;

    if (!numberArray.length) {
        console.log('numberArray must not be empty!');
        return 0;
    }

    for (let i = 0; i < numberArray.length; i++) {
        if (numberArray[i] % 2 === 0) {
            const indexValue = numberArray[i];
            const tripleEvenNumber = indexValue * multiplier;
            result += tripleEvenNumber;
        }
    }
    
    return result;
}

console.log(sumOfTripledEven(ArrayNumbers));

/**
 * New way
 * @param {Array} numberArray
 * @returns {Number} - Sum of all tripled even numbers
 */
function sumOfTripledEvenFinal(numberArray) {
    if (!numberArray.length) {
        console.log('numberArray cannot be empty!');
        return 0;
    }

    const even = numberArray.filter(number => number % 2 === 0);
    const triple = even.map(number => number * multiplier);
    return triple.reduce((acc, currentNumber) => acc + currentNumber, 0);
}

console.log(sumOfTripledEvenFinal(ArrayNumbers));