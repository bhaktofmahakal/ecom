import express from 'express';
import { CheckoutService } from '../services/checkoutService.js';
import { CartService } from '../services/cartService.js';
import { validateCheckout, ValidationError } from '../validators.js';

const router = express.Router();

/**
 * POST /api/checkout
 * Process checkout and return receipt
 * Body: { name: string, email: string, items: CartItem[] }
 */
router.post('/', async (req, res) => {
  try {
    const payload = validateCheckout(req.body);

    // Process checkout
    const receipt = await CheckoutService.processCheckout(payload.name, payload.email, payload.items);

    // Clear cart after successful checkout
    await CartService.clearCart();

    res.status(201).json({
      success: true,
      data: receipt,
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
    console.error('Error processing checkout:', errorMessage);
    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/checkout/receipts
 * Retrieve all receipts (admin view)
 */
router.get('/receipts', async (req, res) => {
  try {
    const receipts = await CheckoutService.getAllReceipts();
    res.json({
      success: true,
      data: receipts,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error fetching receipts:', errorMessage);
    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/checkout/receipts/:receiptId
 * Retrieve a specific receipt
 */
router.get('/receipts/:receiptId', async (req, res) => {
  try {
    const { receiptId } = req.params;

    if (!receiptId) {
      return res.status(400).json({
        success: false,
        error: 'Receipt ID is required',
        statusCode: 400,
        timestamp: new Date().toISOString(),
      });
    }

    const receipt = await CheckoutService.getReceiptById(receiptId);

    if (!receipt) {
      return res.status(404).json({
        success: false,
        error: 'Receipt not found',
        statusCode: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.json({
      success: true,
      data: receipt,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error fetching receipt:', errorMessage);
    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;