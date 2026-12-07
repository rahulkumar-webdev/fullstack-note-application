import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
 const navigate = useNavigate()

async function Logout(){

  // Check if your auth cookie or token still exists
try{
const logout = await axios.post("http://localhost:3000/api/auth/logout",{},{withCredentials:true})
console.log(logout);
    navigate("/",{replace:true})

 }catch(err){
console.log(err.response.data);
 window.location.replace("/");
 }


 
 

}

  return (

    <div className=" select-none sticky top-0 bg-[#CFEAE0] text-white h-10 w-full flex justify-between items-center p-5  caret-transparent">
        <h5>welcome, rahul</h5>
        <div className='flex gap-5 '>
             <h5 className='text-[#5b9982] select-none underline  cursor-pointer '>my notes</h5>
             <h5 onClick={Logout} className='text-blue-500 font-mono cursor-pointer active:underline select-none '>LogOut Now!</h5>
        </div>
       
    </div>

  )
}

export default Header