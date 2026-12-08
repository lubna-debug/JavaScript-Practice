// ==========================================
// 1. let & const (vs var)
// ==========================================

// var: Can be re-declared and re-initialized (reassigned)
var name = "Ali"
var name = "Hassan"
var name = "Muhammad"
console.log(name)

// let: Cannot be re-declared in the same scope, but can be re-initialized (reassigned).
// Note: Re-declaring `let name` below will throw a SyntaxError; 
let name = "Musa"
name = " Ali"
console.log(name); 

// const: Cannot be re-declared or re-assigned after initialization.
// Note: Re-assigning `name = "Waheed"` below will throw a TypeError.
const name = "Danyal"
 name = "Waheed"

console.log(name);

// ==========================================
// 2. Template Literals
// ==========================================
// Use backticks (`...`) instead of quotes to embed variables/expressions with ${...}
let firstname = "Lubna"
let secondname = "mir"
console.log(`your full name is ${firstname} ${secondname}`)

// ==========================================
// 3. Array Destructuring
// ==========================================
// Unpacks values from an array into distinct variables by position
let fruits = ["apple", "banana","apricot","pomegranate"]

let [fruit1, fruit2, fruit3, fruit4] = fruits

console.log(fruit2)


// ==========================================
// 4. Object Destructuring
// ==========================================
// Unpacks properties from an object into variables matching the property names
// (e.g., `rollno` will be undefined since `user` does not have a `rollno` property)
let user = {
   name : "Hassan",
   age : 24,
 
}

let {name, age,} = user
console.log(name)

// ==========================================
// 5. Spread Operator (...)
// ==========================================
// Expands elements of an array into another array (combining arrays `a` and `b`)
const a= [1,2,3,4,5]
const b = [7,8,9]

const result = [...a, ...b]
console.log(result)

// Combining two arrays (`name` and `rollno`) using the spread operator
const name = ["Lubna", "farah", "Ali"]
const rollno = [10, 15, 18]

const all = [...name, ...rollno]
console.log(all)

// ==========================================
// 6. Array Destructuring (Multiple Arrays)
// ==========================================
// Extracts individual elements from the `name` and `rollno` arrays into variables
const name = ["Lubna", "farah", "Ali"]
const rollnum = [10, 15, 18]

let [name1, name2, name3] = name
let [rollno1, rollno2, rollno3] = rollno
console.log(rollnum1)
