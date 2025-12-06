const db = require('../models');
const Employee = db.Employee;

exports.create = async (req, res) => {
    try {
        const e = await Employee.create(req.body);
        res.status(201).json(e);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.list = async (req, res) => {
    const employees = await Employee.findAll();
    res.json(employees);
};

exports.view = async (req, res) => {
    const e = await Employee.findByPk(req.params.id);
    if (!e) return res.status(404).json({ error: 'Employee not found' });
    res.json(e);
};

exports.update = async (req, res) => {
    const e = await Employee.findByPk(req.params.id);
    if (!e) return res.status(404).json({ error: 'Employee not found' });
    await e.update(req.body);
    res.json(e);
};

exports.remove = async (req, res) => {
    const e = await Employee.findByPk(req.params.id);
    if (!e) return res.status(404).json({ error: 'Employee not found' });
    await e.destroy();
    res.status(204).send();
};
