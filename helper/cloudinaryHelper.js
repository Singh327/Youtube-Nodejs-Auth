const cloudinary = require('../config/cloudinary');

// To  upload an image to cloudinary
const uploadToCloudinary = async (filepath)=>{
    try{
      const result = await cloudinary.uploader.upload(filepath);
      return {
        url : result.secure_url,
        publicId : result.public_id
      }
    }
    catch(e){
        console.log("Error while uploading to cloudinary",e);
        throw new Error("Error while uploading to cloudinary")
    }
}

module.exports = {uploadToCloudinary }