const User = require('../model/User');

const bcrypt = require('bcryptjs')

const jwt = require('jsonwebtoken');


const RegisterUser = async (req,res)=>{
   try{
    const {username,email,password,role}   =  req.body;
    // Check if the user already exist in database
    const checkExistingUser = await User.findOne({$or:[{username},{email}]}); // Finds the user with this username or email if  exist in database
    if(checkExistingUser){
        return res.status(400).json({
            success:false,
            message:'user already exists either with same username or same email , please try again with different username or email'
        })
    }

    // Hash user password 
    const salt  = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password,salt);

    // create a new user and save in database

    const newlyCreatedUser = new User({
        username,
        email,
        password:hashPassword,
        role : role || 'user'
    })

    await newlyCreatedUser.save();
    if(newlyCreatedUser){
        res.status(201).json({
        success:true,
        message:"user registered successfully"
       })
    }
    else{
        res.status(400).json({
            success:false,
            message:'Unable to register user'
        })
    }
   }
   catch(e){
    console.log(e);
    res.status(500).json({
        success:false,
        message:"something went wrong"
    })
   }
}

const LoginUser = async(req,res)=>{
   try{
    const {username,password} = req.body;

    // find if the current user exists in database
    const user = await User.findOne({username});
    if(!user){
        return res.status(400).json({
            success:false,
            message:'Invalid user credentials'
        })
    }

    // If the user is found , check for password
    const checkPassword = await bcrypt.compare(password,user.password);
    if(!checkPassword){
        return res.status(400).json({
            sucess:false,
            message:'Invalid Password, Please try again'
        })
    }

    // create a user token
    
    const accesstoken = jwt.sign({
        userId : user._id,
        username: user.username,
        role:user.role
    },process.env.JWT_SECRET_KEY,{expiresIn:'30m'})
    
    res.status(200).json({
        sucess:true,
        message:"logged in successfully",
        accesstoken:accesstoken 
    })

   }
   catch(e){
     console.log(e);
    res.status(500).json({
        success:false,
        message:"something went wrong"
    })
   }
}

const changePassword = async (req,res)=>{
    try{
      const userID = req.userInfo.userId;
      const {oldpassword,newPassword} = req.body;
      // Get the current logged in user
      const user = await User.findById(userID);
      if(!user){
        return res.status(400).json({
            success:false,
            message:'User not found'
        })
      }
      // check the old password
      const isPassword = await bcrypt.compare(oldpassword,user.password);
      if(!isPassword){
        return res.status(400).json({
            success:false,
            message:'Incorrect password provided'
        })
      }
      

      // Hash the new password

      const salt  = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword,salt);

      user.password = hashedPassword;
      await user.save();

      res.status(200).json({
        success:true,
        message:'password changed successfully'
      })
    }
    catch(e){
         console.log(e);
    res.status(500).json({
        success:false,
        message:"something went wrong"
    })
    }
}

module.exports = {RegisterUser,LoginUser,changePassword};