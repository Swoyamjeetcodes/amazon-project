import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { updateCartQuantity } from "./checkout/checkoutHeader.js";
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-class.js';
// import '../data/backend-practice.js';
Promise.all([
  new Promise((resolve) => {
    loadProducts(() => {
      resolve();
    });
  }),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  }) 
  
]).then(() => {
  renderOrderSummary();
  updateCartQuantity();
  renderPaymentSummary();
});
// new Promise((resolve) => {
//   loadProducts(() => {
//     resolve('alu');
//   });

// }).then((h) => {
//   console.log(h);
  
//   return new Promise((resolve) => {
//     loadCart(() => {
//       resolve(h);
//     });
//   }); 

// }).then((h) => {
//   console.log(h);
  
//   renderOrderSummary();
//   updateCartQuantity();
//   renderPaymentSummary();
// });



// loadProducts(() => {
//   loadCart(() => {
//     renderOrderSummary();
//     updateCartQuantity();
//     renderPaymentSummary();
//   });
// });

