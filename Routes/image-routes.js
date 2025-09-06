const express = require('express');
const auth_middleware = require('../middleware/auth-middleware');
const isAdminMiddlware = require('../middleware/admin-middleware');
const {uploadImageController,fetchAllImages,deleteImageController} = require('../controllers/image-controller')
const uploadMiddleware = require('../middleware/upload-middleware');

const router = express.Router();


// upload the image

router.post('/upload',
    auth_middleware,
    isAdminMiddlware,
    uploadMiddleware.single('image'),
    uploadImageController);


// to get all the images

router.get('/get',auth_middleware,fetchAllImages);

// delete the image
router.delete('/:id',auth_middleware,isAdminMiddlware,deleteImageController);

module.exports = router;