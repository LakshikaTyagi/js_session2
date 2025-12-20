// lecture 3 : Creating a Promise , Chaining & Error Handling

const cart = ["shoes", "pants", "shirt"];

// consumer part
const promise =  createOrder(cart); // createOrder is an async operation , so it will return us a promise
console.log(promise);
promise.then(function (orderId) {
    console.log(orderId);
// },function (err){
//     console.log(err.message);
// })
})
.catch(function(err){
    console.log(err.message);
})

// producer part
function createOrder(cart){
    const pr = new Promise(function(resolve,reject){
        // createOrder
        // validateCart
        // orderId
        if(!validateCart(cart)){
            const err = new Error("Cart is not valid");
            //const err = "Cart is not valid";
            reject(err);
        }
        // logic for createOrder
        const orderId = "12345";
        if(orderId){
            //resolve(orderId);
            setTimeout(function () {
                resolve(orderId);
            },1000);
            
        }
    });
    return pr;
}

function validateCart(cart){
    return true;
}

function proceedToPayment(orderId){
    return new Promise(function(resolve,reject){
        resolve("Payment successful");
    });

};

// promise chaining

createOrder(cart)
    .then(function (orderId){
        console.log(orderId);
        return orderId;
    })
    .then(function (orderId) {
        return proceedToPayment(orderId);
    })
    .then(function(paymentInfo){
        console.log(paymentInfo);
        console.log("success");
    })
    .catch(function (err){
        console.log(err.message);
    });

// reach proceedToPayment even if cart is failed


createOrder(cart)
    .then(function (orderId){
        console.log(orderId);
        return orderId;
    })
    .catch(function (err){
        console.log(err.message);
    })
    .then(function (orderId) {
        return proceedToPayment(orderId);
    })
    .then(function(paymentInfo){
        console.log(paymentInfo);
        console.log("success");
    })
    
// 

function showOrderSummary(orderId){
    return new Promise(function (resolve,reject){
        resolve("order placed successfully");
    })
}

function updateWallet(wallet){
    return new Promise(function (resolve,reject){
        resolve("some amount is detected");
    })
}

createOrder(cart)
    .then(function (orderId){
        console.log("promise chain 4 async operation")
        return orderId;
    })
    .then(function (orderId){
        console.log("order created");
        return proceedToPayment(orderId);
    })
    .then(function (paymentInfo){
        console.log(paymentInfo);
        return (showOrderSummary(paymentInfo));
    })
    .then(function (wallet){
        console.log(wallet);
        return updateWallet(wallet);
    })
    .then(function (amount){
        console.log(amount);
    })
    .catch(function(err){
        console.log(err.message);
    })