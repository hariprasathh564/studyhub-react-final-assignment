import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Students from "./components/Students"
import AddStudents from "./components/AddStudent"
import Home from './components/Home'
import About from "./components/About"

function App() {
  

  return (
    <>

       <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/About' element={<About/>} />
      <Route path='/Students' element={<Students/>} />
      <Route path='/Addstudent' element={<AddStudents/>} />
     </Routes>
    </>
  )
}

export default App;
