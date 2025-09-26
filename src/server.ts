import express from 'express';
import router from './router';
import db from './config/db';   
import colors from 'colors';

// Database connection

async function connectDB(){
    try {
        await db.authenticate();
        db.sync(); // This creates the table if it doesn't exist (you can remove it if not needed)
        console.log(colors.bgGreen.magenta('Database connected successfully'));
    } catch (error) {
        console.log(colors.bgRed.white.bold('Error connecting to the database:'));
    }
} 

connectDB();
// Initialize Express server
const server = express();
// Middleware to parse JSON bodies
server.use(express.json());

server.use('/products', router);

export default server;