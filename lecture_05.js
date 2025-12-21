// lecture 5 : async await

// what is async in js
async function getData(){
    return "namaste";
}
const dataPromise = getData();
console.log(dataPromise);
dataPromise.then(res => console.log(res));

const p = new Promise((resolve,reject) => {
    resolve("promise resolved value");
});

async function prom(){
    return p;
}
const m = prom();
console.log(m);
m.then(res => console.log(res));