import React , {useState , useEffect} from 'react'
import { BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import SectionOne from './Pages/SectionOne.jsx'
import SectionTwo from './Pages/SectionTwo.jsx'
import SectionThrere from './Pages/SectionThrere.jsx'
import SectionFour from './Pages/SectionFour.jsx'
import Footer from './Pages/Footer.jsx'
import ModernWarFare from './Pages/ModernWarFare.jsx' 
import ModernWarFare2 from './Pages/ModernWarFare2.jsx' 
import ModernWarFare3 from './Pages/ModernWarFare3.jsx' 

function Home (){
  function Scroll(){
    window.scroll(0 , 0)
  }
  return(
    <>
      <SectionOne />
      <SectionTwo />
      <SectionThrere />
      <SectionFour />
      <button className='Button' id='Button' onClick={Scroll}>^</button>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ModernWarFare" element={<ModernWarFare />} />
        <Route path="/ModernWarFare2" element={<ModernWarFare2 />} />
        <Route path="/ModernWarFare3" element={<ModernWarFare3 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App