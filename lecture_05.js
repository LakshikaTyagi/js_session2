// lecture 5 : async await

// what is async in js
// async function getData(){
//     return "namaste";
// }
// const dataPromise = getData();
// console.log(dataPromise);
// dataPromise.then(res => console.log(res));

const p = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("promise resolved value");
    },10000);
});

const q = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("promise resolved value");
    },5000);
});

// async function prom(){
//     return p;
// }
// const m = prom();
// console.log(m);
// m.then(res => console.log(res));

// handling promises before async and await

// function without_async() {
//     p.then(res => console.log(res));
//     console.log("Namaste javascript"); //it is printed first
// }
// without_async();

//handling promise with the help of async & await
async function handlePromise() {
    console.log("hello");
    const val = await q;
    console.log("namaste javascript");
    console.log(val);
    const val2 = await p;
    console.log("second time", val2);
    const val3 = await p;
    console.log("third time", val3);
}
// await is only valid in async function 
handlePromise();
console.log("outside function");


// Real World examples of async/await

//const API_URL = "https://api.github.com/users/lakshikaTyagi";
// const API_URL = "https://invalidrandomurli";


// async function realHandlePromise () {
//     try{
//         const data = await fetch(API_URL);
//         // it returns a response object which is a promise
//         //console.log(data);

//         const jsonValue = await data.json();
//         // we do .json to convert that response body into json
//         console.log(jsonValue);
//     } catch(err) {
//         console.log(err);
//     }
    
//     //fetch().then(res => res.json()).then(res => console.log(res));

//     // fetch() => Response.json() => jsonValue/result
// }

// realHandlePromise();

// Error Handling

//method 1 :  wrap the code inside try block and then add catch method

// method 2 : realHandlePromise().catch(err => console.log(err));
 