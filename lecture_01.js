// lecture 01 : Callback Hell
// 1. importance of callbacks
// 2. issues with callback
// a. callback hell , b. inversion of control

console.log("namaste");

setTimeout(function () {
  console.log("javascript");
}, 1000);

console.log("season 2");

const cart = ["shoes", "pants", "shirt"];
// callback hell : callback inside callback inside callback, a lot of nested callbacks , the code becomes unreadable and unmaintainable
api.createOrder(cart, function () {
  api.proceedToPayment(function () {
    api.showOrderSummary(function () {
      api.updateWallet();
    });
  });
});

// inversion of control : loses control over our code because we pass that callback function into another function, we don't know whether that function will execute our callback or not
api.createOrder(cart, function () {
    api.proceedToPayment();
})

