/**
 *   Returns the total of all numbers in an array.
 */
function sum(numbers){
    let total = 0

    for (let number in numbers) {
        total += numbers[number]
    }

    return total
}

console.log(sum([3,4,5]))

/**
 *  Returns the average of the numbers in an array. Return 0 if the array is empty.
 */
function average(numbers){
    let total = 0
    let i = 0
    for (; i < numbers.length; i++) {
        total += numbers[i]
    }

    if(i === 0){
        return 0
    }

    return total/i
}

console.log(average([1,2,3,4,5]))

/**
 *  Returns a new array with duplicate values removed while preserving the original order.
 */
function unique(array){
    let uniqueValues = []

    for (const element of array) {
        if (!uniqueValues.includes(element)) {
            uniqueValues.push(element)
        }
    }

    return uniqueValues
}

console.log(unique([1,2,3,4,5]))

/**
 * Divides an array into smaller arrays containing no more than the specified number of elements.
 */
function chunk(array, size){
    let chunks = []

    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size))
    }

    return chunks
}

console.log(chunk([1,2,3,4,5], 2))

/**
 *  Returns a new array containing the unique values found in both arrays.
 */
function intersection(firstArray, secondArray){
    let inBoth = []

    for (const element of firstArray) {
        if (secondArray.includes(element)) {
            inBoth.push(element)
        }
    }

    return inBoth
}

console.log(intersection([1,2,3,4,5], [1,3]))