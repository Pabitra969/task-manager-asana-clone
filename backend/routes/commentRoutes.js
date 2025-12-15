const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const upload = require('../config/multer');
const { addCommentHandler, uploadFileAndCommentHandler, deleteCommentHandler, updateCommentHandler, getAllComments } = require('../controllers/commentController');

router.post('/add', userAuth, addCommentHandler);
router.post('/upload', userAuth, upload.single('file'), uploadFileAndCommentHandler);
router.post('/delete', userAuth, deleteCommentHandler);
router.post('/update', userAuth, updateCommentHandler);
router.get('/:id', userAuth, getAllComments);


module.exports = router;