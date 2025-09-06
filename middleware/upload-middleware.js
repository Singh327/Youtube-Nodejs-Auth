const multer = require('multer');
const path = require('path');


// Set our multer storage - where to store the files 
const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,"uploads/")
    },
    filename: function(req,file,cb){
        cb(null,
            file.fieldname + "-" + Date.now() + path.extname(file.originalname)
        )
    }
})

// Check file filter function - function to control which files are accepted

const checkFileFilter = (req,file,cb)=>{
    if(file.mimetype.startsWith('image')){
        cb(null,true);
    }
    else{
        cb(new Error("Not an image! Please upload only images"))
    }
}

module.exports = multer({
    storage:storage,
    fileFilter: checkFileFilter,
    limits:{
        fieldSize: 5 *1024 *1024  // 5 MB  file size
    }
})