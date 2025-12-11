const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const upload = require('../config/multer');
const { addCommentHandler, uploadFileAndCommentHandler } = require('../controllers/commentController');

router.post('/add', userAuth, addCommentHandler);
router.post('/upload', userAuth, upload.single('file'), uploadFileAndCommentHandler);

module.exports = router;