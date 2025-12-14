import { cart, calculateCartQuantity } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";

export function updateCartQuantity() {
  
  document.querySelector('.js-checkout-header-middle-section')
    .innerHTML = `Checkout (<a class="return-to-home-link"
            href="amazon.html">${calculateCartQuantity()} items</a>)`;
}