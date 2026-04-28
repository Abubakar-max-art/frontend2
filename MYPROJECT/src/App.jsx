import React from 'react'
import Navbar from "./components/Navbar"
import Body from "./components/Body"
import Footer from "./components/Footer"
const App = () => {
  return (
    <div>
      <Navbar/>
      <div className='body-cards'>

        <Body/>
         <Body/> 
         <Body/> 
         
        
      
      </div>
    <div className='box2'>
       <Body/>
         <Body/> 
         <Body/> 
       
    </div>
      <Footer/>
    </div>
  )
}

export default App
