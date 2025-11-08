import express from 'express';
import { CartService } from '../services/cartService.js';
import { ProductService } from '../services/productService.js';
import {
  validateAddToCart,
  validateUpdateCartItem,
  validateCartItemId,
  ValidationError,
} from '../validators.js';

const router = express.Router();

/**
 * GET /api/cart
 * Retrieve current cart state with computed totals
 */
router.get('/', async (req, res) => {
  try {
    const cart = await CartService.getCart();
    res.json({
      success: true,
      data: cart,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error fetching cart:', errorMessage);
    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * POST /api/cart
 * Add item to cart
 * Body: { productId: string, qty: number }
 */
router.post('/', async (req, res) => {
  try {
    const payload = validateAddToCart(req.body);

    // Validate product exists and has stock
    const product = await ProductService.getById(payload.productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
        statusCode: 404,
        timestamp: new Date().toISOString(),
      });
    }

    if (product.stock < payload.qty) {
      return res.status(400).json({
        success: false,
        error: `Insufficient stock. Available: ${product.stock}`,
        statusCode: 400,
        timestamp: new Date().toISOString(),
      });
    }

    // Add to cart
    await CartService.addItem(payload.productId, product.name, product.price, payload.qty);
    const cart = await CartService.getCart();

    res.status(201).json({
      success: true,
      data: cart,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        success: false,
        error: error.message,
        statusCode: 400,
        timestamp: new Date().toISOString(),
      });
    }

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error adding to cart:', errorMessage);
    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * PUT /api/cart/:cartItemId
 * Update cart item quantity
 * Body: { qty: number }
 */
router.put('/:cartItemId', async (req, res) => {
  try {
    const cartItemId = validateCartItemId(req.params.cartItemId);
    const payload = validateUpdateCartItem(req.body);

    await CartService.updateItem(cartItemId, payload.qty);
    const cart = await CartService.getCart();

    res.json({
      success: true,
      data: cart,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        success: false,
        error: error.message,
        statusCode: 400,
        timestamp: new Date().toISOString(),
      });
    }

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error updating cart item:', errorMessage);

    if (errorMessage.includes('not found')) {
      return res.status(404).json({
        success: false,
        error: errorMessage,
        statusCode: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * DELETE /api/cart/:cartItemId
 * Remove item from cart
 */
router.delete('/:cartItemId', async (req, res) => {
  try {
    const cartItemId = validateCartItemId(req.params.cartItemId);

    await CartService.removeItem(cartItemId);
    const cart = await CartService.getCart();

    res.json({
      success: true,
      data: cart,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        success: false,
        error: error.message,
        statusCode: 400,
        timestamp: new Date().toISOString(),
      });
    }

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error removing cart item:', errorMessage);

    if (errorMessage.includes('not found')) {
      return res.status(404).json({
        success: false,
        error: errorMessage,
        statusCode: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;