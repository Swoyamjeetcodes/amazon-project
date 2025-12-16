import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { updateCartQuantity } from "./checkout/checkoutHeader.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-class.js';
// import '../data/backend-practice.js';

async function loadPage() {
  try {
    await loadProductsFetch();

    const value = await new Promise((resolve) => {
      loadCart(() => {
        resolve('value3');
      });
    });
    
  } catch (error) {
    console.log('unexpected error. Please try again later', error);
  }
  

  renderOrderSummary();
  updateCartQuantity();
  renderPaymentSummary();
}
loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  }); 

]).then(() => {
  renderOrderSummary();
  updateCartQuantity();
  renderPaymentSummary();
});
*/

/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve('alu');
  });

}).then((h) => {
  console.log(h);
  
  return new Promise((resolve) => {
    loadCart(() => {
      resolve(h);
    });
  }); 

}).then((h) => {
  console.log(h);
  
  renderOrderSummary();
  updateCartQuantity();
  renderPaymentSummary();
});
*/

/*
// loadProducts(() => {
//   loadCart(() => {
//     renderOrderSummary();
//     updateCartQuantity();
//     renderPaymentSummary();
//   });
// });
*/
