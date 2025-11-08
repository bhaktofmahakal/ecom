import {
  validateAddToCart,
  validateUpdateCartItem,
  validateCheckout,
  ValidationError,
} from './validators.js';

describe('Validators', () => {
  describe('validateAddToCart', () => {
    it('should validate correct payload', () => {
      const payload = { productId: 'p_1', qty: 2 };
      const result = validateAddToCart(payload);

      expect(result.productId).toBe('p_1');
      expect(result.qty).toBe(2);
    });

    it('should throw error for invalid product ID', () => {
      const payload = { productId: '', qty: 2 };

      expect(() => validateAddToCart(payload)).toThrow(ValidationError);
    });

    it('should throw error for invalid quantity', () => {
      const payload = { productId: 'p_1', qty: 0 };

      expect(() => validateAddToCart(payload)).toThrow(ValidationError);
    });

    it('should throw error for missing fields', () => {
      const payload = { productId: 'p_1' };

      expect(() => validateAddToCart(payload)).toThrow(ValidationError);
    });

    it('should throw error for quantity exceeding max', () => {
      const payload = { productId: 'p_1', qty: 1000 };

      expect(() => validateAddToCart(payload)).toThrow(ValidationError);
    });
  });

  describe('validateUpdateCartItem', () => {
    it('should validate correct payload', () => {
      const payload = { qty: 5 };
      const result = validateUpdateCartItem(payload);

      expect(result.qty).toBe(5);
    });

    it('should throw error for invalid quantity', () => {
      const payload = { qty: 0 };

      expect(() => validateUpdateCartItem(payload)).toThrow(ValidationError);
    });

    it('should throw error for negative quantity', () => {
      const payload = { qty: -1 };

      expect(() => validateUpdateCartItem(payload)).toThrow(ValidationError);
    });
  });

  describe('validateCheckout', () => {
    it('should validate correct checkout payload', () => {
      const payload = {
        name: 'John Doe',
        email: 'john@example.com',
        items: [
          {
            id: 'c_1',
            productId: 'p_1',
            name: 'Item',
            price: 100,
            qty: 1,
          },
        ],
      };

      const result = validateCheckout(payload);

      expect(result.name).toBe('John Doe');
      expect(result.email).toBe('john@example.com');
      expect(result.items).toHaveLength(1);
    });

    it('should throw error for invalid email', () => {
      const payload = {
        name: 'John Doe',
        email: 'invalid-email',
        items: [
          {
            id: 'c_1',
            productId: 'p_1',
            name: 'Item',
            price: 100,
            qty: 1,
          },
        ],
      };

      expect(() => validateCheckout(payload)).toThrow(ValidationError);
    });

    it('should throw error for empty name', () => {
      const payload = {
        name: '',
        email: 'john@example.com',
        items: [
          {
            id: 'c_1',
            productId: 'p_1',
            name: 'Item',
            price: 100,
            qty: 1,
          },
        ],
      };

      expect(() => validateCheckout(payload)).toThrow(ValidationError);
    });

    it('should throw error for empty cart', () => {
      const payload = {
        name: 'John Doe',
        email: 'john@example.com',
        items: [],
      };

      expect(() => validateCheckout(payload)).toThrow(ValidationError);
    });

    it('should throw error for name too long', () => {
      const payload = {
        name: 'a'.repeat(101),
        email: 'john@example.com',
        items: [
          {
            id: 'c_1',
            productId: 'p_1',
            name: 'Item',
            price: 100,
            qty: 1,
          },
        ],
      };

      expect(() => validateCheckout(payload)).toThrow(ValidationError);
    });
  });
});