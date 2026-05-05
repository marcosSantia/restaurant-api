const Order = require('../models/Order');

const ordersService = require('../services/ordersService');

const createOrder = async (req, res, next) => {
  console.log(req.body);
  try {
    const result = await ordersService.createOrder(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const getOrders = async (req, res, next) => {
  try {
    const result = await ordersService.getOrders(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const result = await ordersService.getOrderById(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const updateOrder = async (req, res, next) => {
  try {
    const result = await ordersService.updateOrder(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const deleteOrder = async (req, res, next) => {
  try {
    const result = await ordersService.deleteOrder(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};
