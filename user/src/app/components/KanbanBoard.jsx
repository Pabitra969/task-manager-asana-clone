"use client"
import { useEffect, useState } from 'react' 
import React from 'react'
import Navbar from './Navbar'
import Link from 'next/link'

const KanbanBoard = () => {
  const [user, setUser] = useState(null);
  const [statuses, setStatuses] = useState([]);
  const [tasks, setTasks] = useState([]);

  // load the user
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const userData = JSON.parse(user);
      setUser(userData);
      console.log(userData);
    }
  }, [])

  // fetch the status
  

  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar user={user} />

        <div className='ml-10 mr-10 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-linear-to-l from-cardBackground to-gradientRight max-h-[75vh] min-h-[75vh] overflow-y-auto custom-scrollbar border rounded-2xl border-[#505051] '>
          <div className='pl-10 text-xl font-bold sticky top-0 z-10 bg-linear-to-l from-cardBackground to-gradientRight h-14 flex items-center gap-5'>
            <Link href={"/home"}>
              <div className='hover:cursor-pointer'>My Tasks</div>
            </Link>
            <Link href={"#"}>
              <div className='hover:cursor-pointer text-blue-400'>Task Board</div>
            </Link>
          </div>



        </div>

      </div>
    </section>
  )
}

export default KanbanBoard