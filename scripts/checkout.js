import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { updateCartQuantity } from "./checkout/checkoutHeader.js";
// import '../data/cart-class.js';

renderOrderSummary();
updateCartQuantity();
renderPaymentSummary();