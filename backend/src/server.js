import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path'

import noteRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
const app = express()
const __dirname =path.resolve()




//middleware
if(process.env.NODE_ENV!=="production"){
app.use(cors());
}
app.use(express.json());


app.use('/api/notes', noteRoutes);
dotenv.config();

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))
app.get("*",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
})
}

connectDB();
const PORT = process.env.PORT;
app.listen(PORT, ()=>{
    console.log("Server started on port:",PORT)
})


//Status Code
//1xx - Information
//2xx - Success
//3xx - Redirection
//4xx - Client Error
//5xx - Server Error


