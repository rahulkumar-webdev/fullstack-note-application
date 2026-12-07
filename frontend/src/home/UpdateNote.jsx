import axios from 'axios'
import React, { useRef, useState } from 'react'

const UpdateNote = ({editVal,editdisplay, setEditdisplay,updateproperties,setBoxess}) => {


const title = useRef(null)
const note = useRef(null)


async function submited(e){
    e.preventDefault();
    try{
      console.log("from updated side",editVal._id);
   await axios.put(`http://localhost:3000/api/curd/updateNote/${editVal._id}`, { "note":note.current.value,"title":title.current.value},{ withCredentials: true })

    }catch(err){
      console.log(err.response.data);
    }


    const boxess = updateproperties.boxess[updateproperties.key]

    // i think this we have to learn 
   
setBoxess(prev => {
  const updated = [...prev];
  if (true) {
    boxess.title = title.current.value
    boxess.note = note.current.value;
  }

  return updated;
});
  

}
 function setdisplay(){
  
setEditdisplay("none")

 }

  return (
    <div style={{display:editdisplay}}  className='fixed left-[16%] top-[35%] h-78 w-75 bg-blue  bg-[#A26DBA] flex justify-center items-center rounded-xl'>
        <div>
         
          
          <form onSubmit={(e)=>{submited(e)}}>
           <h1 className='text-start pl-4 font-bold mb-3 bold text-[#F5A18F] text-2xl flex gap-35'>Editing...<p onClick={setdisplay} className=' select-none caret-transparent cursor-none text-4xl font-extralight text-red-500 flex'>x</p></h1>
           <textarea ref={note} defaultValue={editVal.note}    name='note'  required placeholder='enter your note' className=' focus:outline-none pl-2 rounded-xl w-68 h-20 resize-none ml-3 mb-2 border-[0.5px] bg-[#FCE8E3]'/>
         
           <textarea ref={title} defaultValue={editVal.title}   name="title"   required placeholder='inter your title' className='pl-2 focus:outline-none rounded-xl w-68 h-13 resize-none ml-3 mb-3 border-[0.5px] bg-[#FCE8E3] '/>
           <button type='submit' onClick={setdisplay}  className='h-9 w-62 rounded-xl active:scale-95 bg-[#D22D62] cursor-pointer ml-3' >Update now</button>
           </form>
        </div> 
      
    </div>
  )
}

export default UpdateNote