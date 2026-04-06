import React from 'react'
import "../App.css";
import { useState, useEffect } from 'react';


const Screensizing = () => {


  const [screenSize, setScreenSize] = useState({
    width:window.innerWidth,
    height:window.innerHeight
  });

  const updateScreenSize = () =>{
    setScreenSize({
      width:window.innerWidth,
      height:window.innerHeight
      
    });
  }




useEffect(() =>{
  window.addEventListener('resize', updateScreenSize);
  return () =>{
    window.removeEventListener('resize', updateScreenSize);
  };
}, []);




  return (
    <div className='main-container'>
    <h2>Welcome to React Js</h2>
    <h1>Screen Size Example</h1>
    <p>Resize the window to see the screen size:</p>
    <div className='sub-container'>
      <p>Width: {screenSize.width} px </p>
      <p>Height: {screenSize.height} px</p>
    </div>

    <p className='note'>Note: If you want see the current screen size expand the window you see the width and height</p>

    </div>
  )
}

export default Screensizing