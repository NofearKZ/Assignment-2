const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/employeeController');

router.post('/', ctrl.create);
router.get('/', ctrl.list);
router.get('/:id', ctrl.view);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
