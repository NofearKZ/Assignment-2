const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');

router.post('/', ctrl.create);
router.get('/', ctrl.list);
router.get('/:id', ctrl.view);

module.exports = router;
