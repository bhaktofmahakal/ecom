import { CartService } from './cartService.js';

describe('CartService', () => {
  describe('calculateSubtotal', () => {
    it('should calculate correct subtotal for multiple items', () => {
      const items = [
        { id: '1', productId: 'p1', name: 'Item 1', price: 100, qty: 2 },
        { id: '2', productId: 'p2', name: 'Item 2', price: 50, qty: 1 },
      ];

      // Using private method via any type cast for testing
      const calculateSubtotal = (CartService as any).calculateSubtotal;
      const result = calculateSubtotal(items);

      expect(result).toBe(250);
    });

    it('should return 0 for empty cart', () => {
      const items: never[] = [];
      const calculateSubtotal = (CartService as any).calculateSubtotal;
      const result = calculateSubtotal(items);

      expect(result).toBe(0);
    });
  });

  describe('getTaxRate', () => {
    it('should return correct tax rate', () => {
      const rate = CartService.getTaxRate();
      expect(rate).toBe(0.1);
    });
  });

  describe('getShippingCost', () => {
    it('should return correct shipping cost', () => {
      const cost = CartService.getShippingCost();
      expect(cost).toBe(30);
    });
  });

  describe('cart calculations', () => {
    it('should correctly calculate totals with tax and shipping', () => {
      const subtotal = 100;
      const taxRate = CartService.getTaxRate();
      const shippingCost = CartService.getShippingCost();

      const expectedTax = Math.round(subtotal * taxRate);
      const expectedTotal = subtotal + expectedTax + shippingCost;

      expect(expectedTax).toBe(10);
      expect(expectedTotal).toBe(140);
    });
  });
});