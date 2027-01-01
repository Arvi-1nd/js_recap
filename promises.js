const MyPromise = new Promise((resolve, reject) => {
    //Asychronous operation
    if (true) {
        resolve("good"); //fullfill promise
    }else {
        reject("bad"); // reject the promise
    }
});

MyPromise.then((value)=> {
    console.log(value)
}).catch((value) => {
    console.log(value)
}).finally(() => {
    console.log("always")
});


