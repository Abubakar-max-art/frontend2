import React from 'react'
import "./Navbar.css"
const Navbar = () => {
  return (
    
    <div>
        <div className='nav-parent'>
            <div><h1>Navbar</h1></div>
            <div className='nav-option'>
                <p>About me</p>
                <p>contact me</p>
                <div style={{marginTop:"20px"}}>
                    <button className='onclick'>login</button>
                    <button className='click'>sign up</button>
                </div>
            </div>
        </div>
    
      
    </div>
  )
}

export default Navbar
