const db = require('../models');
const Product = db.Product;

exports.create = async (req, res) => {
    try {
        const p = await Product.create(req.body);
        res.status(201).json(p);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.list = async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
};

exports.view = async (req, res) => {
    const p = await Product.findByPk(req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
};

exports.update = async (req, res) => {
    const p = await Product.findByPk(req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    await p.update(req.body);
    res.json(p);
};

exports.remove = async (req, res) => {
    const p = await Product.findByPk(req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    await p.destroy();
    res.status(204).send();
};
