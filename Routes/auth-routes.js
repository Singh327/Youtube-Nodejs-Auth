const express  =require('express');
const {RegisterUser,LoginUser,changePassword} = require("../controllers/auth-controller")
const router = express.Router();
const auth_middleware = require('../middleware/auth-middleware')

// All routes are related to authentication and authorisation

router.post('/register',RegisterUser);

router.post('/login',LoginUser);

router.post('/change-password',auth_middleware,changePassword);

module.exports = router;