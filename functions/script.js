// Named Function

function greet() {
    console.log("Hello ")
}

greet()

// Parameterized Function

function average(a, b) {
    console.log((a + b) / 2)
}
average(20, 5)

function greet(name){
    console.log("hello " +  name)
}
greet("lubna")

// Anonymous Function & Function Expression --
//  // Anonymous function= without a name function

function () {
    console.log()
}




// To put function in a variable
// funtion expression 
let a = function () {
    console.log()
}
a()


// Multi Parameterize Function

function multiply (d, e, f){
    console.log((d*e*f))
}
multiply(30,20,10)

// Return Function

function multiply (d, e, f){
    return((d*e*f))
}
let summ = multiply(30,20,10)

console.log(summ);

// IIFE Immedately Invoked Function Expression (Advanced)

(function (){
    console.log("hello")
}) ();

// Arrow Function
()=> {}

let multiply= (d,e,f) => {
    return ((d*e*f))
}
summ = multiply(30,20,10)
console.log(summ);