import React from 'react'
import shoe from "../assets/shoe_image.png"
import flipcart from "../assets/flipkart.png"
import amazon from "../assets/amazon.png"

const Card = () => {
  return (
    <div className="flex w-[1125px]  mt-[100px] ml-[280px] mb-[100px]">
      <div className="w-[595px]">
        <div className="h-[306px] text-[105px] font-extrabold leading-[102px]">
            <p>YOUR FEET</p>
            <p>DESERVE</p>
            <p>THE BEST</p>
        </div>
        <div className="w-[404px] h-[91px] text-gray-600 font-semibold text-[16px] mt-2">
            <p>YOUT FEET DESERVE THE BEST AND WE'RE HERE TO</p>
            <p>HELP YOU WITH OUR SHOES. YOUR FEET DESERVE</p>
            <p>THE BEST AND WE'RE HERE TO HELP YOU WITH OUR</p>
            <p>SHOES</p>
        </div>
        <div className="flex h-[41px] gap-4 mt-5">
            <button className="bg-red-600 text-white pr-[16px] pl-[16px] pt-[6px] pb-[6px] font-semibold text-[18px]">Shop Now</button>
            <button className="text-gray-600 font-semibold pt[6px] pb-[6px] pl-[16px] pr-[16px] outline text-[18px]">Category</button>
        </div>
        <div className="mt-2">
            <p className="text-gray-400">Also Available On</p>
            <div className="flex gap-2 mt-2">
                <img src={flipcart} alt="flipcart"/>
                <img src={amazon} alt="amazon"/>
            </div>
        </div>
      </div>
      <div>
        <img src={shoe} alt="shoe"/>
      </div>
    </div>
  )
}

export default Card
