import express from 'express';
const app = express();
import {connectDB} from "./config/db.js"
import dotenv from 'dotenv'
const port = 3000;

dotenv.config();

app.get("/", (req,res) => {
    res.status(200).json({message:" hello panda "});
})

app.listen(port, () => {
  console.log(`server is running on port at http://localhost:${port} `);
})
connectDB().catch((err) => {
    console.error("MongoDB connection error:", err);
})