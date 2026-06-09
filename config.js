import mongoose from "mongoose";
import dns from "dns";


async function connectDB(){

    try{

        dns.setServers(['8.8.8.8','8.8.4.4']);
        await mongoose.connect("");
        console.log("Connected Successfully");
        
    }
    catch(e){
        console.log("Unable to connect with the database " + e);
    }

}


export default connectDB;