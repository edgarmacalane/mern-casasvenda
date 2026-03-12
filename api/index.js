import express from "express";
import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
dotenv.config();

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

mongoose.connect(process.env.MONGO).then(() =>{
    console.log("Connected to MongoDB");
}).catch(() =>{
    console.log("Error: " + err)
});

const app = express();

app.listen(3000, () => {
    console.log("Server is running on port 3000")
});