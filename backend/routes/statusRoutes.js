const express = require('express');
const router = express.Router();
const { getStatusHandler } = require('../controllers/statusController');

router.get('/', getStatusHandler);

module.exports = router;