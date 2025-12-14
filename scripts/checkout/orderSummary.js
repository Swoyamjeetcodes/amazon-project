import { calculateCartQuantity, cart, removeFromCart, updateDeliveryOption, updateQuantity } from "../../data/cart.js";
import { products, getProduct } from "../../data/products.js";
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js'
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {deliveryOptions, getDeliveryOption} from '../../data/deliveryOptions.js'
import {formatCurrency} from '../utils/money.js'
import { renderPaymentSummary } from "./paymentSummary.js";
import { updateCartQuantity } from "./checkoutHeader.js";


export function renderOrderSummary() {
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = getProduct(productId);
    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);
    const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays, 'days'
      );
      const dateString = deliveryDate.format('dddd, MMMM D');
    cartSummaryHTML += `<div class="cart-item-container
    js-cart-item-container
    js-cart-item-container-${productId}">
    <div class="delivery-date">
      Delivery date: ${dateString}
    </div>

    <div class="cart-item-details-grid">
      <img class="product-image"
        src="${matchingProduct.image}">

      <div class="cart-item-details">
        <div class="product-name js-product-name-${productId}">
          ${matchingProduct.name}
        </div>
        <div class="product-price">
          $${matchingProduct.getPrice()}
        </div>
        <div class="product-quantity js-product-quantity-${productId}">
          <span>
            Quantity: <span class="quantity-label js-quantity-label-${productId}">${cartItem.quantity}</span>
          </span>
          <span class="update-quantity-link link-primary js-update-quantity-link" data-product-id="${productId}">
            Update
          </span>
          <input type="text" class="quantity-input js-input-${productId}">
          <span class="save-quantity-link link-primary js-save-quantity-link" data-product-id="${productId}">Save</span>
          <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${productId}" data-product-id="${productId}">
            Delete
          </span>
        </div>
      </div>

      <div class="delivery-options">
        <div class="delivery-options-title">
          Choose a delivery option:
        </div>
        ${deliveryOptionsHTML(productId, cartItem)}
        </div>
      </div>
    </div>
    `

  });
  function deliveryOptionsHTML(productId, cartItem) {
    let html = '';
    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays, 'days'
      );
      const dateString = deliveryDate.format('dddd, MMMM D');

      const priceString = deliveryOption.priceCents === 0
        ? 'Free -'
        : `$${formatCurrency(deliveryOption.priceCents)} -`;

        const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html +=`
      <div class="delivery-option js-delivery-option js-delivery-option-${productId}-${deliveryOption.id}"
          data-product-id="${productId}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio" 
          class="delivery-option-input js-delivery-option-input-${productId}-${deliveryOption.id}"
          ${isChecked ? 'checked' : ''}
          name="delivery-option-${productId}">
        <div>
        <div class="delivery-option-date">
          ${dateString}
        </div>
        <div class="delivery-option-price">
          ${priceString} Shipping
        </div>
        </div>
      </div>
      `

    });
    return html;
  }
  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

document.querySelectorAll('.js-delete-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);
      const container = document.querySelector(`.js-cart-item-container-${productId}`);
      container.remove();
      renderPaymentSummary();
      renderOrderSummary();
      updateCartQuantity();

    });
  });
  
document.querySelectorAll('.js-delivery-option')
  .forEach((element) => {
    element.addEventListener('click', ()=> {
      const {productId, deliveryOptionId} = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
      updateCartQuantity();

    });
  });

document.querySelectorAll('.js-update-quantity-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.add('is-editing-quantity');
    });
  });
  
document.querySelectorAll('.js-save-quantity-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.remove('is-editing-quantity');
      const input = document.querySelector(`.js-input-${productId}`);
      const inputValue = Number(input.value);  
      updateQuantity(productId, inputValue);
      renderOrderSummary();
      renderPaymentSummary();
      updateCartQuantity();

    });
  });
}
