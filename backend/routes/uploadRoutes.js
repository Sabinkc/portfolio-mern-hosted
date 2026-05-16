const express = require('express');
const router = express.Router();
const { uploadImage, uploadVideo, upload } = require('../controllers/uploadController');
const auth = require('../middleware/auth');

router.post('/image', auth, upload.single('file'), uploadImage);
router.post('/video', auth, upload.single('file'), uploadVideo);

module.exports = router;