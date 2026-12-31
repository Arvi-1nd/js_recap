if (false)
    console.log("Hello")
else
    console.log("Bye")

const age = 2 < 3 ? "okay cool" : "no"
console.log(age)


//switch statement

const value = 6

switch (value){
    case 3:
        console.log("3 is cool")
        break;
    case 4:
        console.log("4 is not cool")
        break;
    default:
        console.log("okay")
        break;
}



const digits = [ 1,2,3,4,5];
const doubled = digits.map((num) => num * 2 )
console.log(doubled)


const nums = [2,4,9,6,10,13,18]

const evenNum = nums.filter(num => num % 2 === 0 )

console.log(evenNum)