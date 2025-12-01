const express = require('express');
const router = express.Router();
const CustomerController = require('../controllers/CustomerController');

router.get('/', CustomerController.index.bind(CustomerController));
router.get('/products/:id', CustomerController.show.bind(CustomerController));

module.exports = router;
