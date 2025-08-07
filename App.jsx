import { useState } from 'react'
import './App.css'
import Allrouter from './Router/Allrouter'
import Navbar from './Component/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ImageSlider from './ImageSlider';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Allrouter/>
      <div>
      <ImageSlider />
    </div>
      </>
  )
}

export default App