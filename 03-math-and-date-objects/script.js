// MATH OBJECT


Math.floor(10.6)
console.log(Math.floor(10.6));

Math.ceil(10.7)
console.log(Math.ceil(10.7))

//DICE GAME
Math.random()
console.log (Math.ceil(Math.random()*6));


// Age Calculator
{
let birthyear= +prompt ("Enter your age")
let now= new Date()
let currentYear=now.getFullYear()

let age= currentYear - birthyear

console.log("you are"+ age + "years old")
}


//BIRTHMONTH CALCULATION
{
let birthyear= +prompt ("Enter your age")
let birthmonth=+prompt("Enter your birthmonth ")
let now= new Date()
let nowmonth=now.getMonth()
let currentYear=now.getFullYear()

let totalmonths=((currentYear-birthyear)*12) + (nowmonth-birthmonth)

console.log("you are"+ totalmonths + "months old");
alert("you are"+totalmonths+ "months old");
}




