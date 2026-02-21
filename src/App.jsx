import React from 'react'
import NavBar from './Components/NavBar/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/home/Home';
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <>
     <div className='app'>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />}/>
      </Routes>
    </div>
    <Footer />
    </>
   
  )
}

export default App
