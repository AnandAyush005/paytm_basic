import express from "express"
import router from "./routes/index.js";
import connectDB from "./config.js";
import path from "path";
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());


// Equivalent of __filename and __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use("/api/v1", router);


app.get('/signin', (req, res) => {
  res.sendFile(path.join(__dirname, './frontend', 'signin.html'));
});

app.get('/signup', (req,res)=>{
    res.sendFile(path.join(__dirname, './frontend' , 'signup.html'));
})

app.get('/bank', (req,res)=>{
    res.sendFile(path.join(__dirname, './frontend' , 'bank.html'));
})

connectDB()
.then(()=>{
        app.listen(8000, ()=>{
        console.log("Paytm backend is running on the port 8000");
    })
})
.catch((e)=>{
    console.log("MONGODB connection failed !!! ", err);
})