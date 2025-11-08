import express from 'express';
import { ProductService } from '../services/productService.js';
import { validateProductId } from '../validators.js';

const router = express.Router();

/**
 * GET /api/products
 * Retrieve all products
 */
router.get('/', async (req, res) => {
  try {
    const products = await ProductService.getAll();
    res.json({
      success: true,
      data: products,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error fetching products:', errorMessage);
    res.status(500).json({
      success: false,
      error: errorMessage,
      statusCode: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/products/:id
 * Retrieve a specific product by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const productId = validateProductId(req.params.id);
    const product = await ProductService.getById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
        statusCode: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.json({
      success: true,
      data: product,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error fetching product:', errorMessage);
    res.status(400).json({
      success: false,
      error: errorMessage,
      statusCode: 400,
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;