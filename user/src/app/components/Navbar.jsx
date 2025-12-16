"use client"
import React from 'react'
import { useRouter } from "next/navigation";

const Navbar = ({user}) => {
  const name = `${user.first_name} ${user.last_name}`;
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  const router = useRouter();

  const logoutHandler = ()=>{
    localStorage.clear();
    router.push("/login")
  }

  return (
    <div className='ml-10 mr-10 pt-10 sm:ml-30 sm:mr-30 sm:pt-5 '>
      <p className='pb-3'>{currentDate}</p>
      <div className='flex justify-between'>
        <h1 className='text-3xl'>Good Morning, {name}</h1>
        <p className='text-xl font-bold hover:cursor-pointer justify-baseline hover:text-blue-400 transition-all duration-300' onClick={logoutHandler}>Log Out</p>
      </div>
    </div>
  )
}

export default Navbar