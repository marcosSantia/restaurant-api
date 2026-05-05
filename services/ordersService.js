const Order = require('../models/Order');

const createOrder = async (data) => {
  const { customerName, items } = data;

  if (!customerName || !items || !Array.isArray(items) || items.length === 0) {
    const error = new Error('Datos inválidos');
    error.status = 400;
    throw error;
  }

  const order = new Order(data);
  return await order.save();
};

const getOrders = async (query) => {
  const page = Math.max(parseInt(query.page) || 1, 1);

  let limit = parseInt(query.limit) || 10;
  limit = Math.min(limit, 50); // 🔥 límite máximo

  const skip = (page - 1) * limit;

  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  const orders = await Order.find(filter)
    .skip(skip)
    .limit(limit);

  const total = await Order.countDocuments(filter);

  return {
    total,
    page,
    limit,
    data: orders
  };
};

const getOrderById = async (id) => {
  const order = await Order.findById(id);

  if (!order) {
    const error = new Error('Pedido no encontrado');
    error.status = 404;
    throw error;
  }

  return order;
};

const updateOrder = async (id, data) => {
  if (!data || Object.keys(data).length === 0) {
    const error = new Error('Body vacío');
    error.status = 400;
    throw error;
  }

  const updated = await Order.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });

  if (!updated) {
    const error = new Error('Pedido no encontrado');
    error.status = 404;
    throw error;
  }

  return updated;
};

const deleteOrder = async (id) => {
  const deleted = await Order.findByIdAndDelete(id);

  if (!deleted) {
    const error = new Error('Pedido no encontrado');
    error.status = 404;
    throw error;
  }

  return { message: 'Pedido eliminado' };
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};