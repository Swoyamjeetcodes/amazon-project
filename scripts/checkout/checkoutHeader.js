import { cart } from "../../data/cart-class.js";
import { getProduct } from "../../data/products.js";

export function updateCartQuantity() {
  
  document.querySelector('.js-checkout-header-middle-section')
    .innerHTML = `Checkout (<a class="return-to-home-link"
            href="amazon.html">${cart.calculateCartQuantity()} items</a>)`;
}