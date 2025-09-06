const { get } = require('http');
const {uploadToCloudinary}  = require('../helper/cloudinaryHelper');
const Image = require('../model/Image')
const fs = require('fs');
const cloudinary = require('../config/cloudinary')

const uploadImageController= async (req,res)=>{
    try{

        // Check if file is missing in req object
    if(!req.file){
        return res.status(400).json({
            success:false,
            message:"Image not provided"
        })
    }
  

    // Upload to cloudinary and Getting the info from uploaded image in cloudinary
    const {url,publicId} = await uploadToCloudinary(req.file.path);

    // store the image url and public id along with uploadedBy  in database
    const newlyUploadedImage = new Image({
        url,
        publicId,
        uploadedBy:req.userInfo.userId
    })

    await newlyUploadedImage.save();

    // Delete the image from the local storage
    // fs.unlinkSync(req.file.path);

    res.status(201).json({
        success:true,
        message:"Image uploaded successfully",
        image:newlyUploadedImage
    })


    }
    catch(e){
        return res.status(500).json({
            success:false,
            message:'something went wrong'
        })
    }
}

// Handler to fetch all the images
const fetchAllImages = async (req,res)=>{
    try{
        const page =  parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page-1)*limit;
    
        const sortBy = req.query.sortBy || 'createdAt'
        const sortOrder = req.query.sortOrder === 'asc'? 1 : -1;
        const totalImages = await Image.countDocuments();
        const totalPages = Math.ceil(totalImages/limit);
        
        const sortObj = {};
        sortObj[sortBy] = sortOrder;
        const images = await Image.find().sort(sortObj).skip(skip).limit(limit);

      if(images){
        res.status(200).json({
            success:true,
            currentPage : page,
            totalPages: totalPages,
            totalImages:totalImages,
            data:images,
            
        })
      }
    }
    catch(e){
          return res.status(500).json({
            success:false,
            message:'something went wrong why'
        })
    }
}


// Only admin who uploaded the image can delete it
const deleteImageController = async (req,res)=>{
    const getcurrentImageId = req.params.id;
    const userId = req.userInfo.userId;

    // Get the image which is to be deleted 
    const image = await Image.findById(getcurrentImageId);
    if(!image){
        return res.status(404).json({
            success:false,
            message:'Image not found'
        })
    }

    // check if the current user is the one who uploaded the image
    if(image.uploadedBy.toString()!==userId){
        return res.status(403).json({
            success:false,
            message:'You are not authorized to delete this image cause you did not upload it'
        })
    }
    // first delete the image ffrom cloudinary storage
    await cloudinary.uploader.destroy(image.publicId);

    // Noow delete the image from mongodbd
    await Image.findByIdAndDelete(getcurrentImageId);
    res.status(200).json({
        success:true,
        message:'Image deleted successfully'
    })

}

module.exports = {uploadImageController,fetchAllImages,deleteImageController};