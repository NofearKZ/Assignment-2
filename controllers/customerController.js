const db = require('../models');
const Customer = db.Customer;

exports.create = async (req, res) => {
    try {
        const c = await Customer.create(req.body);
        res.status(201).json(c);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.list = async (req, res) => {
    const customers = await Customer.findAll();
    res.json(customers);
};

exports.view = async (req, res) => {
    const c = await Customer.findByPk(req.params.id);
    if (!c) return res.status(404).json({ error: 'Customer not found' });
    res.json(c);
};

exports.update = async (req, res) => {
    const c = await Customer.findByPk(req.params.id);
    if (!c) return res.status(404).json({ error: 'Customer not found' });
    await c.update(req.body);
    res.json(c);
};

exports.remove = async (req, res) => {
    const c = await Customer.findByPk(req.params.id);
    if (!c) return res.status(404).json({ error: 'Customer not found' });
    await c.destroy();
    res.status(204).send();
};
