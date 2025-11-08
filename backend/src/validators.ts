import Joi from 'joi';
import { AddToCartPayload, CheckoutPayload, UpdateCartItemPayload } from './types.js';

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Validation schemas
const productIdSchema = Joi.string().required().messages({
  'string.empty': 'Product ID cannot be empty',
  'any.required': 'Product ID is required',
});

const emailSchema = Joi.string()
  .email()
  .required()
  .messages({
    'string.email': 'Invalid email format',
    'string.empty': 'Email cannot be empty',
    'any.required': 'Email is required',
  });

const nameSchema = Joi.string()
  .min(2)
  .max(100)
  .required()
  .messages({
    'string.min': 'Name must be at least 2 characters',
    'string.max': 'Name must not exceed 100 characters',
    'any.required': 'Name is required',
  });

const quantitySchema = Joi.number()
  .integer()
  .min(1)
  .max(999)
  .required()
  .messages({
    'number.base': 'Quantity must be a number',
    'number.integer': 'Quantity must be a whole number',
    'number.min': 'Quantity must be at least 1',
    'number.max': 'Quantity must not exceed 999',
    'any.required': 'Quantity is required',
  });

const priceSchema = Joi.number()
  .positive()
  .messages({
    'number.positive': 'Price must be greater than 0',
  });

export const validateAddToCart = (payload: unknown): AddToCartPayload => {
  const schema = Joi.object({
    productId: productIdSchema,
    qty: quantitySchema,
  });

  const { error, value } = schema.validate(payload, { stripUnknown: true });

  if (error) {
    throw new ValidationError(error.details[0].message);
  }

  return value as AddToCartPayload;
};

export const validateUpdateCartItem = (payload: unknown): UpdateCartItemPayload => {
  const schema = Joi.object({
    qty: quantitySchema,
  });

  const { error, value } = schema.validate(payload, { stripUnknown: true });

  if (error) {
    throw new ValidationError(error.details[0].message);
  }

  return value as UpdateCartItemPayload;
};

export const validateCheckout = (payload: unknown): CheckoutPayload => {
  const schema = Joi.object({
    name: nameSchema,
    email: emailSchema,
    items: Joi.array()
      .items(
        Joi.object({
          id: Joi.string().required(),
          productId: productIdSchema,
          name: Joi.string().required(),
          price: priceSchema.required(),
          qty: quantitySchema,
        })
      )
      .min(1)
      .required()
      .messages({
        'array.min': 'Cart cannot be empty',
      }),
  });

  const { error, value } = schema.validate(payload, { stripUnknown: true });

  if (error) {
    throw new ValidationError(error.details[0].message);
  }

  return value as CheckoutPayload;
};

export const validateProductId = (id: unknown): string => {
  const { error, value } = productIdSchema.validate(id);

  if (error) {
    throw new ValidationError('Invalid product ID');
  }

  return value as string;
};

export const validateCartItemId = (id: unknown): string => {
  const schema = Joi.string().required();
  const { error, value } = schema.validate(id);

  if (error) {
    throw new ValidationError('Invalid cart item ID');
  }

  return value as string;
};