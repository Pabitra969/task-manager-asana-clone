"use client"
import React from 'react'
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Navbar = ({user}) => {
  const name = user
  ? `${user.first_name} ${user.last_name}`
  : "User";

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

  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true
  });

  const [greeting, setGreeting] = useState("")

  useEffect(() => {
    const current = currentTime.split(" ")[0]; // "9:30"
    const [hours, minutes] = current.split(":").map(Number);

    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes >= 6 * 60 && totalMinutes < 12 * 60) {
      setGreeting("Good Morning");
    } else if (totalMinutes >= 12 * 60 && totalMinutes < 18 * 60) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }
  }, [currentTime]);


  return (
    <div className='ml-10 mr-10 pt-10 sm:ml-30 sm:mr-30 sm:pt-5 '>
      <p className='pb-3'>{currentDate}</p>
      <div className='flex justify-between'>
        <h1 className='text-3xl'>{greeting}, {name}</h1>
        <p className='text-xl font-bold hover:cursor-pointer justify-baseline hover:text-blue-400 transition-all duration-300' onClick={logoutHandler}>Log Out</p>
      </div>
    </div>
  )
}

export default Navbar