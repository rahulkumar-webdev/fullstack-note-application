
import Home from "./home/Home.jsx"
import Login from './authentication/Login.jsx'
import Create from './authentication/Create.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div> 
      
      <BrowserRouter>
          <Routes>
             <Route path='/' element={<Login/>}/>
             <Route path='/login' element={<Login/>}/>
             <Route path='/create' element={<Create/>}/>
             <Route path='/home' element={<Home/>}/>
            
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App