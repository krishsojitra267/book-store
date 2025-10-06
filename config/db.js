const mongoose = require("mongoose")

const dbconnect =async()=>{
    await mongoose.connect("mongodb://localhost:27017/book")
    console.log("database is connect")
}

module.exports={dbconnect}