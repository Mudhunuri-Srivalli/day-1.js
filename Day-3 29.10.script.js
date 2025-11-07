// Create a variable using var, another using let, and one using const. Print all in console

// Creating variables
var name = "Valli";
let age = 22;
const country = "India";

// Printing all in console
console.log(name);
console.log(age);
console.log(country);

// // out put:
// Valli
// 22
// India

// // Try to reassign values to each variable — note which ones throw an error.

// // Declare variables
// var city = "Hyderabad";
// let age = 22;
// const country = "India";

// // Try reassigning
// city = "Vijayawada";    
// age = 23;                
// // country = "USA";      

// // Print all values
// console.log(city);     // Vijayawada
// console.log(age);      // 23
// console.log(country);  // India

// // output:
// If you uncomment the line

// country = "USA";




// // Create a block ({ }) and declare a let and a var variable inside. Try accessing them outside the block.

// {
//   var city = "Hyderabad";
//   let age = 22;

//   console.log("Inside block:");
//   console.log("city =", city); 
//   console.log("age =", age);   
// }

// console.log("Outside block:");
// console.log("city =", city);   
// // console.log("age =", age);  

// // Inside block:
// city = Hyderabad
// age = 22
// // Outside block:
// city = Hyderabad
// Uncaught ReferenceError: age is not defined



// // 

// function testScope() {
//   var x = 10;
//   console.log("Inside function: x =", x); 
// }

// testScope();

// console.log("Outside function: x =", x); 

// // Inside function: x = 10
// Uncaught ReferenceError: x is not defined







// //  Data Types Tasks

// // Create variables for all JS data types: String, Number, Boolean, Null, Undefined, Object, Array, Symbol, BigInt.

// // String
// let name = "Valli";

// // Number
// let age = 22;

// // Boolean
// let isStudent = true;

// // Null
// let emptyValue = null;

// // Undefined
// let notAssigned;

// // Object
// let person = { firstName: "Valli", lastName: "Varma" };

// // Array
// let fruits = ["apple", "banana", "mango"];

// // Symbol
// let uniqueId = Symbol("id");

// // BigInt
// let bigNumber = 9876543210123456789n;

// // Print typeof for each variable.

// // String
// let name = "Valli";

// // Number
// let age = 22;

// // Boolean
// let isStudent = true;

// // Null
// let emptyValue = null;

// // Undefined
// let notAssigned;

// // Object
// let person = { firstName: "Valli", lastName: "Varma" };

// // Array
// let fruits = ["apple", "banana", "mango"];

// // Symbol
// let uniqueId = Symbol("id");

// // BigInt
// let bigNumber = 9876543210123456789n;

// // Print typeof for each variable
// console.log("String:", typeof name);          
// console.log("Number:", typeof age);          
// console.log("Boolean:", typeof isStudent);   
// console.log("Null:", typeof emptyValue);      
// console.log("Undefined:", typeof notAssigned);
// console.log("Object:", typeof person);        
// console.log("Array:", typeof fruits);         
// console.log("Symbol:", typeof uniqueId);      
// console.log("BigInt:", typeof bigNumber);     

// // out put:
// String: string
// Number: number
// Boolean: boolean
// Null: object
// Undefined: undefined
// Object: object
// Array: object
// Symbol: symbol
// BigInt: bigint


