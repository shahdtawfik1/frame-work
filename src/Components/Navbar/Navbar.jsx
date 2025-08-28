import { useEffect, useState } from "react";
import { NavLink } from "react-router";

export default function Navbar() {
const [scrolled,setScrolled]=useState(false)
  useEffect(()=>{
    let timer=null
    function handleScroll(){
      clearInterval(timer)
      timer=setTimeout(() => {
        if(window.scrollY>80){
          setScrolled(true)
        }else{
          setScrolled(false)
        }
        console.log("scrolling");
        
      }, 100);
    }
    window.addEventListener("scroll",handleScroll)
  },[])
  return (
    <>  
      <nav className={`bg-gray-700 fixed w-full left-0 top-0 z-20 transition-[padding] duration-200 ${scrolled?"py-7" : "py-9"}`}>
        <div className="container px-5 flex justify-between uppercase">
          <h2 className="text-white text-3xl font-bold"><NavLink to="/home">start framework</NavLink></h2>
          <ul className=" gap-8 hidden lg:flex">
            <li className="text-white font-bold "><NavLink to="/about" className={({isActive})=>{return `${isActive ? "bg-[#1abc9c] px-3 py-2 rounded-md":""}`}}>about</NavLink></li>
            <li className="text-white font-bold "><NavLink to="/portfolio" className={({isActive})=>{return `${isActive ? "bg-[#1abc9c] px-3 py-2 rounded-md":""}`}}>Portfolio</NavLink></li>
            <li className="text-white font-bold"><NavLink to="/contact" className={({isActive})=>{return `${isActive ? "bg-[#1abc9c] px-3 py-2 rounded-md":""}`}}>contact</NavLink></li>
          </ul>
          <div className=" border-1 border-gray-300 rounded-md p-1 lg:hidden cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-9 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </div>
        </div>
      </nav>
    </>
  )
}
