// A) Difference Between var and let

// 1. Declare a variable inside a block using var. Try accessing it outside the block.
{
  var x = 10;
}
console.log("1. var inside block, accessed outside:", x); // Output: 10

// 2. Declare a variable inside a block using let. Try accessing it outside the block.
{
  let y = 20;
}
// Uncommenting the next line will cause an error:
// console.log("2. let inside block, accessed outside:", y); // ReferenceError

// 3. Create a loop using var and check if the variable is accessible outside the loop.
for (var i = 0; i < 3; i++) {
  // loop body
}
console.log("3. var in loop, accessed outside:", i); // Output: 3

// 4. Create a loop using let and check if the variable is accessible outside the loop.
for (let j = 0; j < 3; j++) {
  // loop body
}
// Uncommenting the next line will cause an error:
// console.log("4. let in loop, accessed outside:", j); // ReferenceError

// 5. Main differences between var and let:
/*
   - Scope:
     var is function-scoped; let is block-scoped.
   - Hoisting:
     Both are hoisted, but var is initialized as undefined, let is not initialized.
   - Re-declaration:
     var can be re-declared in the same scope; let cannot.
*/

// B) JavaScript Variable Practice

// 1. Create variables for firstName and lastName. Combine them into a fullName using template literals.
let firstName = "Parisha";
let lastName = "Sharma";
let fullName = `${firstName} ${lastName}`;
console.log("B1. Full name:", fullName);

// 2. Declare two number variables and perform addition, subtraction, multiplication, and division.
let num1 = 8;
let num2 = 4;
console.log("B2. Addition:", num1 + num2);
console.log("B2. Subtraction:", num1 - num2);
console.log("B2. Multiplication:", num1 * num2);
console.log("B2. Division:", num1 / num2);

// 3. Create a variable that stores the result of checking if one number is greater than another.
let isGreater = num1 > num2;
console.log("B3. Is num1 greater than num2?", isGreater);

// 4. Create a constant variable and try to reassign it. Observe the behavior.
// const PI = 3.14159;
// Uncommenting the next line will cause an error:
// PI = 3.15; // TypeError: Assignment to constant variable.

// 5. What is the output of the following expression: !!"hello" + +"5" - 3?
let result = !!"hello" + +"5" - 3;
console.log('B5. Output of the expression:', result); // Output: 2

// 6. Use template literals to create a multi-line string.
let multiLineString = `This is the first line.
This is the second line.`;
console.log("B6. Multi-line string:", multiLineString);

// 7. Destructure an array and an object.
let arr = [1, 2, 3];
let [a, b] = arr;
console.log("B7. Destructured array:", a, b);

let obj = { p: 4, q: 5 };
let { p, q } = obj;
console.log("B7. Destructured object:", p, q);

// 8. Use the spread operator to combine two arrays.
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combinedArr = [...arr1, ...arr2];
console.log("B8. Combined array:", combinedArr);

// 9. Use the rest operator to collect function arguments.
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("B9. Sum of numbers:", sum(1, 2, 3, 4, 5));

// 10. What is the output of the following code?
let foo = 1;
{
  let foo = 2;
  console.log("B10. Inside block:", foo); // Output: 2
}
console.log("B10. Outside block:", foo); // Output: 1