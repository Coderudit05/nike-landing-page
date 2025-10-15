import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Footer from './Components/Footer'

function App() {
  return (
    <div className='w-screen h-screen bg-linear-to-r/srgb from-indigo-500 to-teal-400 p-4'>
      <Navbar />
      <Hero />
      <Footer />
    </div>
  )
}

export default App
