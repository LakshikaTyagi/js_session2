// Lecture 2 : Promises

// promises are used to handle async operations in javascript

// code example of callbacks and promises

const cart = ["shoes", "pants", "shirt"];

// earlier method
createOrder(cart , function () {
    proceedToPayment(orderId); 
}); //create an order and generate orderId

const promise = createOrder(cart);
//when this line is execute , createOrder API will return us a promise, promise is nothing but an empty object with some data value in it {}. the data value will hold whatever this createOrder API will return to us.
// {data : undefined}
// we have order details after whatever async time it takes
// {data : orderDetails}

// in world of promises
promise.then(function () {
    proceedToPayment(orderId); 
});
// when undefined is replaced by orderDetails , after it immediately promise.then object 