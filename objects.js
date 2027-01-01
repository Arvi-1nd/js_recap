const obj = {
    name: "Alice",
    age: 23,
    sayHello: function() {
        return "hello"
    },
    career: {}
}

const obj2 = {
    hairColor: "black",
    arr: [1, 2, 3],
    name: "Tim"
}

const obj3 = {...obj,...obj2}

const {hairColor, name} = obj3
console.log(hairColor,name)

const mySet = new Set();
mySet.add(1)

mySet.has(1)
mySet.size

mySet.clear()

const arr = [...mySet]


const myMap = new Map()
const numberMap = new Map([[1, 'one'], [2, 'two']]);

myMap.set(4,"four")
myMap.delete(4)
myMap.get(1)
myMap.has(1)

myMap.clear()


const arr1 = Array.from(myMap)



