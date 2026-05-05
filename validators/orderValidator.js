const Joi = require('joi');

const createOrderSchema = Joi.object({
  customerName: Joi.string().required(),
  items: Joi.array().items(Joi.string()).min(1).required()
});

const updateOrderSchema = Joi.object({
  customerName: Joi.string(),
  items: Joi.array().items(Joi.string()),
  status: Joi.string()
}).min(1);

module.exports = {
  createOrderSchema,
  updateOrderSchema
};