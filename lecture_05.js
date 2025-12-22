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
    },5000);
});

const q = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("promise resolved value");
    },2000);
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

// handling promise with the help of async & await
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
// 42:49