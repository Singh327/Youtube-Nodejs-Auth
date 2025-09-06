
const express = require('express');

const auth_middleware = require('../middleware/auth-middleware')

const router = express.Router();

router.get('/welcome',auth_middleware,(req,res)=>{
    const {username,userId,role} = req.userInfo;
    res.json({
        
        message:'Welcome to home page',
        user:{
            _id: userId,
            username,
            role
        }
    })
})

module.exports = router;