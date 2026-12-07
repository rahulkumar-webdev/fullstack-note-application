const mongoose = require("mongoose");
async function connectDb(){
    await mongoose.connect(process.env.DB);
    console.log("connected to D b an  h i did still nort working  th");
}

module.exports = connectDb;