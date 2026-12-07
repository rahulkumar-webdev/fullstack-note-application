import React, { useState } from 'react'
import Create from './Create'
import { useNavigate } from 'react-router-dom'
import axios from "axios"

const Login = () => {
  const navigate = useNavigate();
  const [emailval, setEmailval] = useState("")
  const [passwordval, setPasswordval] = useState("")
  const [display, setDisplay] = useState("none")
 const [errorval, setErrorval] = useState("")
  async function submited(e) {
    e.preventDefault()
   try{
    
 
    const res = await axios.post("http://localhost:3000/api/auth/register", {"identifyer": emailval,"password":passwordval}, { withCredentials: true });
    if(res.status === 200){
      setTimeout(() => {
        navigate("/home")
      }, 10);
    }}catch(err){
        console.log(err.response.data);
        if(err.response.data.message == 'Password is wrong'){
           setErrorval("password is wrong");
        }else{
          setErrorval("user or email not Exist.")
        }
           setDisplay("flex")
           setTimeout(()=>{
              setDisplay("none")
           },2000)
       
    }
    
   

  }
  

  function email(e){
    setEmailval(e.target.value);
    
  }
   function password(e){
    setPasswordval(e.target.value);
    
  }
  return ( 
    <div className='flex justify-center items-center w-full h-screen bg-gray-100'>
      <div className='p-4 bg-white rounded'>
        <div className='w-80'>
          <form onSubmit={(e)=>{submited(e)}}>
              <h1 className='text-3xl active:none font-medium  text-center mb-10'>Login to your notes.</h1>
              <input required value={emailval} onChange={(e)=>{email(e)}} placeholder='enter username or Email addresss' className='focus:outline-none  mb-3 lg:h-12 rounded h-15 w-80 bg-gray-100 pl-3 text-xl'/>
              <input required value={passwordval} onChange={(e)=>{password(e)}} placeholder='Password'  className=' focus:outline-none  mb-7  h-15 w-80 lg:h-12 rounded bg-gray-100 pl-3 text-xl'/>
              <button  className='rounded-2xl h-15 w-80  text-amber-50  bg-blue-500 pl-3 text-2xl'>Log in </button>
              <p onClick={()=>{
                 navigate("/create")
                }} className='text-blue-600 text-end active:underline mt-5 cursor-pointer'>create an account!</p>
                {/* error messages */}
                <p style={{display:display}} className='text-red-600'>{errorval}</p>
         </form>
       </div> 
       
       </div>
    </div>
  )
}

export default Login
// rahul bhai create a create an account ui goodnight