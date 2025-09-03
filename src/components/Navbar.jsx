import React from 'react'
import logo from "../assets/brand_logo.png"

const Navbar = () => {
  return (
    <div className="flex justify-between w-[1440px] h-[72px]">
      <div>
        <img className="w-[76px] h-[42px] mt-[15px] ml-[85px]" src={logo} alt="Nike" />

      </div>
      <div className="flex gap-7 ">
        <button>MENU</button>
        <button>LOCATION</button>
        <button>ABOUT</button>
        <button>CONTACT</button>
      </div>
      <div className="mt-3 mr-[16px] mb-[6px] w-[75px] h-[31px]">
        <button className="bg-red-700 text-white pt-[6px] pb-[6px] pl-[16px] pr-[16px] ">Login</button>
      </div>
    </div>
  )
}

export default Navbar
