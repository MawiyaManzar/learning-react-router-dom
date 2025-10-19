import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Link } from 'react-router-dom'
import { Route,Routes } from 'react-router-dom'
import Product from './pages/Product'
import About from './pages/About'
import Home from './pages/Home'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Women from './pages/Women'
import Course from './pages/course'

function App() {

  

  return (
    <div className='w-full min-h-screen bg-black text-white'>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home/>}  ></Route>
      <Route path='/about' element={<About/>}  ></Route>
      <Route path='/course' element={<Course/>}  ></Route>
      <Route path='/product' element={<Product/>}  >
      <Route path='men' element={<Men></Men>}></Route>
      <Route path='women' element={<Women></Women>}></Route>
      </Route>
      <Route path='*' element={<Notfound/>} ></Route>
    </Routes>
     
    </div>
  )
}

export default App

