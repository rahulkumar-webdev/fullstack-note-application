import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
const Create = () => {
const [emailval, setEmailval] = useState("")
const [usernameval, setUsernameval] = useState("")
  const [passwordval, setPasswordval] = useState("")
  const [showerror, setShowerror] = useState("")

    const navigate = useNavigate()
 async function submited(e) {
    e.preventDefault()
    try{
    const res = await axios.post("http://localhost:3000/api/auth/create", {"username":usernameval,"email":emailval,"password":passwordval}, { withCredentials: true });
      setTimeout(() => {
           navigate("/home")
       }, 100);
    }catch(err){
      setShowerror("User Exist Already");
      setTimeout(() => {
      setShowerror("");
        
      }, 2000);
   
    }
  
  }


  function email(e){
    setEmailval(e.target.value);
    
  }
   function username(e){
    setUsernameval(e.target.value);
    
  }
   function password(e){
    setPasswordval(e.target.value);
    
  }





  return (
     <div className='flex justify-center items-center w-full h-screen bg-gray-100'>
      <div className='p-4 bg-white rounded'>
        <div className='w-80' >
          <form onSubmit={(e)=>{submited(e)}}>

           <h1 className='text-3xl active:none font-medium  text-center mb-10'>Create New Account</h1>
           <input required value={usernameval} onChange={(e)=>{username(e)}} placeholder='Enter Username' className=' focus:outline-none  mb-3  h-15 w-80 lg:h-12 rounded bg-gray-100 pl-3 text-xl'/>
           <input required value={emailval} onChange={(e)=>{email(e)}} placeholder='Enter Email addresss'  className=' focus:outline-none  mb-3  h-15 w-80 lg:h-12 rounded bg-gray-100 pl-3 text-xl'/>
           <input required value={passwordval} onChange={(e)=>{password(e)}} placeholder='Password'  className='focus:outline-none  mb-7  h-15 w-80 lg:h-12 rounded bg-gray-100 pl-3 text-xl'/>
           <button className='rounded-4xl h-15 w-80  bg-blue-500 text-white pl-3 text-2xl'>Create </button>
           
           <p onClick={()=>{
            navigate("/login")
           }}  className='text-blue-600 text-end active:underline mt-5 cursor-pointer'>Back to login</p>
           </form>
           <p  className='text-red-500'>{showerror}</p>
       </div> 
    </div>
    </div>
    
  )
}

export default Create