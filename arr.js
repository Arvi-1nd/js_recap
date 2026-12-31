let numbers = [2, 4, 8, 12, 16];
console.log(numbers);

// empty array
let a = [];
console.log(a);

let b = [10, 20,30];
console.log(b)


// using constructor 

let c = new Array(20,56,89)
console.log(c)


//Accessing elements

let z = [8,4,3,4,6];

console.log(z[0])
console.log(z[3])

let fst = z[0];

console.log(`first item: ${fst}`)

let lst = z[z.length-1];


console.log(`last item: ${lst}`)


// moifiying

let g = ["j","q","d",'t']

g[1] = "m"


g.push("k")  // adds element to the last part of an array
g.unshift("l") // adds element to the fisrt part of the array

console.log(g)


let y = ["v","k","j","d"]

let popped = y.pop() // removes last element of the index
console.log("before popping", y)
console.log(`Popped value is ${popped}`)
console.log(`After popping ${y}`)

let shifty  = y.shift()
console.log("before shifting", y)
console.log(`Shifted  value is ${shifty}`)
console.log(`After shifting ${y}`)


let splice = y.splice(1,2)
console.log("before splice", y)
console.log(`spliced  value is ${splice}`)
console.log(`After splicing ${y}`)

let h = ["h","e","l","l"]

console.log(typeof h)
console.log(h.toString())

console.log(Array.isArray(h))
console.log( h instanceof Array)

// Creating an Array and Initializing with Values
let o = ["HTML", "CSS", "JS"];

// Check type of array
console.log(typeof a);

const u = 5
const j = new Array(5)

console.log(u,j)