import React from 'react'
import Link from 'next/link'
import Head from 'next/head'

const Navbar = () => {
  
  return (
    <>
    
    
    <nav className="flex w-full h-24 justify-between items-center space-x-3 py-3 px-3 lg:px-10 lg:justify-around lg:space-x-90 bg-linear-to-l from-[#6549e4] to-[#df6bc8]">
        <div><span className="text-[20px] font-medium font-sans f text-[#2e2e72] ">DWARF</span><span className="text-3xl font-bold">\\</span><span className="text-3xl text-[#2e2e72] font-bold">url</span><span>..</span></div>
        <ul className="list-none flex space-x-4 lg:space-x-20 font-semibold items-center ">
            <Link className="hover:cursor-pointer hover:text-[white] font-medium  transition-all duration-150 hover:font-bold active:font-bold  active:scale-90" href="/"><li className="text-[18px] lg:text-2xl">Home</li></Link>
            <Link className="hover:cursor-pointer hover:text-[white] font-medium transition-all duration-150 hover:font-bold active:font-bold active:scale-90" href="/Dash"><li className="text-[18px] lg:text-2xl">Dash</li></Link>
            <Link className="hover:cursor-pointer hover:text-[white] font-medium  transition-all duration-150 hover:font-bold active:font-bold active:scale-90" href="/urls"><li className="text-[15px] lg:text-2xl">Your Urls</li></Link>
        
        </ul>
            
    </nav>
    </>
    
  )
}

export default Navbar
