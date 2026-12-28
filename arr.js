const arr = [1, 2, 3, true]
const arr2 = Array.from("hello")


arr2[0] = "j"
console.log(arr2)
console.log(arr2[arr2.length - 1])

arr2[arr2.length + 5] = "test"

console.log(arr2)