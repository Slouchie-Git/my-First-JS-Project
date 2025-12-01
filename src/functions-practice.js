function Hello() {
    console.log("Hello, world!");
}

Hello();


// number two function with parameters
function greetP(name) {
    console.log(name + "!");
}
greetP("Gus");

// number three function with return value
function addN(a, b) {
 return a + b
}

let number = addN(5, 3)
console.log("the sum of 5 + 3 =",number)

let result = addN(76, 3)
console.log("the sum of 76 + 3 =",result)

let AAA = addN(986, 3)
console.log("the sum of 986 + 3 =",AAA)



function calculateA(birthYear) {
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear
   
}

 let age = calculateA(1654)
    console.log(age)