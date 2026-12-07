import React, { useEffect, useState } from 'react'
import axios from "axios"
import NewNote from '../NewNote';
import UpdateNote from './UpdateNote';
import { useNavigate } from 'react-router-dom';

const Midsection = () => {

const [display, setDisplay] = useState("none")
const [displayUpd, setDisplayUpd] = useState("flex")
// storing an UpdateNote
const [updateproperties, setUpdateproperties] = useState([])
const [deletebox, setDeletebox] = useState([])
const [editVal, setEditVal] = useState([])
const [editdisplay, setEditdisplay] = useState("none")
 const [boxess, setBoxess] = useState([])

const navigate = useNavigate()


// edit fxn
function edit(note){
  
 setEditVal(note);
 console.log("med section side",note);
 if(editdisplay =="none"){
     setEditdisplay("flex")

   }else{
     setEditdisplay("none")
    
   }

}

//boxess

useEffect(() => {
  
  async function feching(){
    try{
        const notes = await axios.get("http://localhost:3000/api/curd/getNotes",{ withCredentials: true });
      setBoxess(notes.data.userNote);
    }catch(err){
      console.log(err.response.data);
      if(err.response.data.message ==="no token no entry");
      console.log("yes right");
    navigate("/",{replace:true})
      
    }
  
  }
feching()

}, [])

// for on off the btn
function clicked(){
   if(display =="none"){
     setDisplay("flex")

   }else{
     setDisplay("none")
   }
}

async function deleted(key){
setBoxess(prev=>prev.filter((note,index) => index !== key ));
await axios.delete(`http://localhost:3000/api/curd/deleteNote/${boxess[key]._id}`,{withCredentials: true })

}
  return (
    <div className=' w-full min-h-screen p-2  bg-[#5B91A3] '>
        {/* //notes area */}
      <div className='flex flex-wrap justify-start gap-5 ' >
            {/* container */}
            {boxess.map((note,key)=>{
                 return <div key={key}  className=' flex flex-col h-fit  rounded p-2 bg-[#2F4A63] text-amber-50 w-45 min-w-0 overflow-hidden break-words '> 
                       <button onClick={()=>{setUpdateproperties({boxess:boxess,key:key}), edit(note)}} className='text-red-400 text-sm w-full text-right '>&edit</button>
                       <h1 className='select-none caret-transparent text-center text-xl font-extrabold break-words'>{note.note}</h1>
                       <p className='break-words select-none caret-transparent'>{note.title}</p>
                       <button onClick={()=>{deleted(key)}} className=' mt-4  bg-red-500   rounded text-center cursor-pointer '>delete</button>
                     </div>
              })}
           
  
        {/* //createing a boxes */}
        <div onClick={clicked} className='select-none caret-transparent fixed right-3 bottom-35 h-20 w-20 pb-3 rounded-full  bg-green-400 text-amber-50 text-6xl p  flex justify-center items-center text-center cursor-pointer '><p>+</p></div>
        <NewNote display={display} done={setDisplay} boxess={boxess} setBoxess={ setBoxess} editVal={editVal} />
          <UpdateNote setBoxess={setBoxess} displayUpd={displayUpd} editVal={editVal} editdisplay={editdisplay}  setEditdisplay={setEditdisplay} edit={edit} updateproperties={updateproperties}/>
        </div>



    </div>

  )
}

export default Midsection