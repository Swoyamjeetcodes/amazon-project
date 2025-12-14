import {addToCart, cart, loadFromStorage, removeFromCart, updateDeliveryOption} from '../../data/cart.js';
describe('Test on Cart', () => { 
  beforeEach(() => {
      spyOn(localStorage, 'setItem');
    });
  describe('test suite: addToCart', () => {
    it('adds an existing product to the cart', () => {
      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 1,
          deliveryOptionId: '1'
        }]);
      });
      loadFromStorage();
      addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

      expect(cart.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart[0].quantity).toEqual(2);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart', `${JSON.stringify(cart)}`);
    });

    it('adds a new product to the cart', () => {
      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([]);
      });
      loadFromStorage();
      addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

      expect(cart.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart[0].quantity).toEqual(1);
      expect(localStorage.setItem).not.toHaveBeenCalledWith('cart', '[]');
    });
});

  describe('test suite: removeFromCart', () => { 
    beforeEach(() => {
      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 1,
          deliveryOptionId: '1'
        }]);
      });
      loadFromStorage();
    });
    it('remove a productId that is not in the cart', () => {    
      removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart.length).toEqual(0);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([]));

    });
  });
  describe('test suite: updateDeliveryOption', () => { 
    beforeEach(() => {
      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 1,
          deliveryOptionId: '1'
        }]);
      });
      loadFromStorage();
    });
    it('update the delivery option', () => {
      updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '2');
      expect(cart[0].deliveryOptionId).toEqual('2');
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart', `${JSON.stringify(cart)}`);
    });
    it('does nothing if the productId is not in the cart', () => {
      updateDeliveryOption('not there', '2');
      expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });
    it('does nothing if the deliveryOptionId is not in the cart', () => {
      updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '4');
      expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });
  });
 });
