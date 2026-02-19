import bodyParser from 'body-parser';
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import app from './app.js'
import connectDB from './src/config/db.config.js';
const port=process.env.PORT || 3000


console.log(process.env)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`app is running on ${port}`)
    })  
})
