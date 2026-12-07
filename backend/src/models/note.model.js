const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
note:{
    required:true,
    type:String
},
title:{
    required:true,
    type:String
},
userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users"
}

})
const noteModel = mongoose.model("notes",noteSchema);

module.exports = noteModel;