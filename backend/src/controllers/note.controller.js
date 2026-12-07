//creating note
async function createNote(req,res){
const {note,title} = req.body;
const noteModel = require("../models/note.model");

const userNote = await noteModel.create({
 note,title,userId:req.userId
})
res.status(201).json({message:"note created successfully",userNote})
}

// feaching all notes
async function getNote(req,res){
const noteModel = require("../models/note.model");
   const userNote = await noteModel.find({userId:req.userId});
   res.status(200).json({message:"note fetched successfully",userNote})
}

// updat all notes
//make an update note function that will update the note based on the id of the note and the userId of the user                  


async function updateNote(req,res){
   const {note,title} = req.body;
   const noteModel = require("../models/note.model");
  
const id = req.params.id;
  const updateNote = await noteModel.findOneAndUpdate(
      {_id:id},
      {note:note,title:title}
    )
console.log(id);
res.status(200).json({message:"note updated successfully",updateNote})
}

async function deleteNote(req,res){
 const id = req.params.id;
 const noteModel = require("../models/note.model");
 const deleteNote = await noteModel.findByIdAndDelete({_id:id});
 res.status(200).json({message:"note deleted successfully",deleteNote})
}

module.exports = {createNote,getNote,updateNote,deleteNote}