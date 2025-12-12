import React from 'react'
import Navbar from './Navbar'

const Dashboard = () => {
  const projects = [
    {
      title: "Your task"
    },
    {
      title: "Your task"
    },
    {
      title: "Your task"
    },
    {
      title: "Your task"
    },
  ]

  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar/>
        <div className='ml-10 mr-10 pt-5 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-cardBackground min-h-[75vh] border rounded-2xl border-[#505051] '>
          <div className='pl-10 text-xl font-bold pb-5 '>
            Your Projects
          </div>
          <div className='space-y-4'>
            {projects.map((item, index) => (
              <div key={index} className='pl-10 w-full h-10 flex items-center space-x-4 hover:bg-[#333537] transition-all'>
                <div className='h-4 w-4 rounded-full border border-[#646464] bg-gradientLeft flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer' >
                  <svg viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M5.5 12.5L10.167 17L19.5 8" stroke="#646464" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                </div>
                <p className='hover:cursor-pointer'>{item.title}</p>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard