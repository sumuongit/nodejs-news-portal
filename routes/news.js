//**********DEPENDENCIES**********//
const express = require('express');
const newsController = require('../controllers/news');
const jwtVerify = require('../middleware/jwt-verify');
const multerImageUpload = require('../middleware/multer-image-upload');
const router = express.Router();

//**********API ENDPOINTS**********//
router.post('/news/create', jwtVerify.tokenVerify, multerImageUpload.imageUpload, newsController.create);
router.get('/news/read/:id', newsController.read);
router.get('/news/read-all', newsController.readAll);
router.patch('/news/update/:id', jwtVerify.tokenVerify, multerImageUpload.imageUpload, newsController.update);
router.delete('/news/delete/:id', jwtVerify.tokenVerify, newsController.delete);

module.exports = router;