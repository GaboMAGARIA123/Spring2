// Task 1
function compressString(input) {
    let compressed = '';
    let count = 1;

    for (let i = 0; i < input.length; i++) {
        if (input[i] === input[i + 1]) {
            count++;
        } else {
            compressed += (count > 1 ? count : '') + input[i];
            count = 1;
        }
    }
    return compressed;
}
console.log(compressString("aaabbcdeeef")); // "3a2bcd3ef"
// Task 2
function capitalizeWords(sentence) {
    return sentence.split('').map((char, index) => {
        if (index === 0 || sentence[index - 1] === ' ') {
            return char.toUpperCase();
        }
        return char;
    }).join('');
}
console.log(capitalizeWords("hello world!")); // "Hello World I'm From Georgia"
console.log(capitalizeWords("javaScript is fun")); // "JavaScript Is Fun"
console.log(capitalizeWords("  leading and  double  spaces")); // "  Leading And  Double  Spaces"
console.log(capitalizeWords("")); // ""
// Task 3
// Write a function that takes a sorted array of numbers and a target number, and returns the index of the target if it exists. Otherwise, return -1.
// The size of the array is guaranteed to be at least 1 and at most 100000.
function searchElement(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        let sua = Math.floor((left + right) / 2);
        if (arr[sua] === target) {
            return sua;
        } else if (arr[sua] < target) {
            left = sua + 1;
        } else {
            right = sua - 1;
        }
    }
    return -1;
}
console.log(searchElement([1, 2, 3, 4, 5], 3)); // 2
console.log(searchElement([1, 2, 3, 4, 5], 6)); // -1
// Task 4
function flatten(arr) {
    if (!Array.isArray(arr)) {
        return [arr];
    }
    return arr.reduce((acc, val) => acc.concat(flatten(val)), []);
}
console.log(flatten([1, 2, [3, 4]])); // [1, 2, 3, 4]
console.log(flatten([1, [2, [3, [4, [5]]]]])); // [1, 2, 3, 4, 5]
console.log(flatten([[], 1, [2]])); // [1, 2]
console.log(flatten([])); // []