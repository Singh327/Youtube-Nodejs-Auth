const mongoose = require('mongoose');


const connectToDb = async ()=>{
    try{
       await mongoose.connect(process.env.MongoDB_URI);
       console.log("Database connected successfully")
    }
    catch(e){
        console.error("MongoDB Connection failed",e);
        process.exit(1);
    }
}

module.exports = connectToDb;