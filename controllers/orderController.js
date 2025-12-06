const db = require('../models');
const Order = db.Order;
const OrderItem = db.OrderItem;
const Product = db.Product;
const Customer = db.Customer;

exports.create = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        const { customerId, items } = req.body;
        const order = await Order.create({ customerId }, { transaction: t });

        let total = 0;
        for (const it of items) {
            const product = await Product.findByPk(it.productId, { transaction: t });
            if (!product) throw new Error(`Product ${it.productId} not found`);
            if (product.inventory < it.quantity) throw new Error(`Insufficient inventory for product ${product.id}`);

            const unitPrice = product.price;
            await OrderItem.create({ orderId: order.id, productId: product.id, quantity: it.quantity, unitPrice }, { transaction: t });

            product.inventory = product.inventory - it.quantity;
            await product.save({ transaction: t });

            total += parseFloat(unitPrice) * it.quantity;
        }

        await t.commit();

        const full = await Order.findByPk(order.id, { include: [{ model: OrderItem, include: [Product] }, Customer] });
        res.status(201).json({ order: full, total: total.toFixed(2) });
    } catch (err) {
        await t.rollback();
        res.status(400).json({ error: err.message });
    }
};

exports.view = async (req, res) => {
    const order = await Order.findByPk(req.params.id, { include: [{ model: OrderItem, include: [Product] }, Customer] });
    if (!order) return res.status(404).json({ error: 'Order not found' });

    const items = order.OrderItems.map(i => ({ productId: i.productId, name: i.Product?.name, quantity: i.quantity, unitPrice: i.unitPrice }));
    const total = items.reduce((s, it) => s + parseFloat(it.unitPrice) * it.quantity, 0);
    res.json({ order, items, total: total.toFixed(2) });
};

exports.list = async (req, res) => {
    const orders = await Order.findAll({ include: [{ model: OrderItem, include: [Product] }, Customer] });
    res.json(orders);
};
