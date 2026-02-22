const mongoose = require("mongoose");

async function connectDB() {

    await mongoose.connect("mongodb+srv://yt:ztDQsju3wDApAR4n@cluster0.wph59rp.mongodb.net/halley");
    console.log("connected to db");
    
}

module.exports = connectDB;