import axios from 'axios';
import React, { useState } from 'react'

const NewNote = ({display,done, setBoxess,boxess})=> {

const [inputval, setInputval] = useState("")
const [textareaval, setTextareaval] = useState("")





function donefxn(){
  done("none");
  
}
async function submited(e){
e.preventDefault();
donefxn()
const res= await axios.post("http://localhost:3000/api/curd/createNote",{"note":inputval,"title":textareaval}, { withCredentials: true })
console.log(res.data.userNote._id);
// create an item to imidiate upgrade
 setBoxess([...boxess,{"note":inputval,"title":textareaval, "_id":res.data.userNote._id}]);
 setInputval("");
setTextareaval("");
}

 

  return (
    <div style={{display:display}} className='fixed left-[16%] lg:left-[40%] top-[35%] h-78 w-68 bg-blue  bg-[#A26DBA] flex justify-center items-center rounded-xl'>
        <div >
           <h1 className='text-right mr-4 text-4xl font-bold text-red-500 cursor-pointer select-none caret-transparent'
                onClick={donefxn}>x</h1>
          <form   onSubmit={(e)=>{submited(e)}}>
           
           <h1 className='text-center mb-3 bold text-[#F5A18F] select-none caret-transparent'>MY NOTE</h1>
           <input value={inputval}  name="title" onChange={(e)=>{setInputval(e.target.value)} }  required placeholder='inter your title' className='pl-2 select-none caret-transparent rounded-xl w-62 h-10 ml-3 mb-3 border-[0.5px] bg-[#FCE8E3] '/>
           <textarea value={textareaval} name='note' onChange={(e)=>{setTextareaval(e.target.value)}} required placeholder='enter your note' className=' select-none caret-transparent pl-2 rounded-xl w-62 h-20 resize-none ml-3 mb-2 border-[0.5px] bg-[#FCE8E3]'/>
           <button type='submit'  className='select-none caret-transparent h-9 w-62 rounded-xl active:scale-95 bg-[#D22D62]  ml-3 cursor-pointer' >Done!</button>
           </form>
        </div>
      
    </div>
  )
}

export default NewNote