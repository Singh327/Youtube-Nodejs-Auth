require('dotenv').config();

const express = require('express');

const authRoutes = require('./Routes/auth-routes');

const homeRoutes = require('./Routes/home-routes');

const adminRoutes = require('./Routes/admin-routes');

const imageRoutes = require('./Routes/image-routes');

const connectToDb = require('./database/db')


const app = express();



// Connect to the database

connectToDb();

// Middlewares

app.use(express.json());

app.use('/api/auth',authRoutes);

app.use('/api/home',homeRoutes);

app.use('/api/admin',adminRoutes);

app.use('/api/image',imageRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server is runnning on port ${PORT}`);
})
