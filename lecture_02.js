// Lecture 2 : Promises

// promises are used to handle async operations in javascript

// code example of callbacks and promises

const cart = ["shoes", "pants", "shirt"];

// earlier method
createOrder(cart, function () {
  proceedToPayment(orderId);
}); //create an order and generate orderId

// using promises
const promise = createOrder(cart);
//when this line is execute , createOrder API will return us a promise, promise is nothing but an empty object with some data value in it {}. the data value will hold whatever this createOrder API will return to us.
// {data : undefined}
// we have order details after whatever async time it takes
// {data : orderDetails}

// in world of promises
promise.then(function () {
  proceedToPayment(orderId);
});
// when undefined is replaced by orderDetails , the callback function we attached to promise object will be automatically called.

// promise in browser
const GITHUB_API = "https://api.github.com/users/akshaymarch7";

const user = fetch(GITHUB_API);
console.log(user);

user.then(function (data) {
  console.log(data);
});

// promise chaining in js
// promise chaining helps to avoid callback hell

// const promise = createOrder(cart);
// promise.then(function () {
//     proceedToPayment(orderId);
// });

// this code is written above, we can also written it as

createOrder(cart)
  .then(function (orderID) {
    proceedToPayment(orderID);
  })
  .then((paymentInfo) => showOrderSummary(paymentInfo))
  .then(function (paymentInfo) {
    updateWalletBalance(paymentInfo);
  });
// createOrder API will return us a promise and then we will attach a callback here
// createOrder -> proceedToPayment -> showOrderSummary -> updateWalletBalance
// we should always return a promise from a promise when we are chaining it.
