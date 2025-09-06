const express = require('express');
const auth_middleware = require('../middleware/auth-middleware')
const isAdminMiddlware = require('../middleware/admin-middleware')
const router = express.Router();

router.get('/welcome',auth_middleware,isAdminMiddlware,(req,res)=>{
    res.json({
        message:"Welcome to  admin page"
    })
})

module.exports = router;