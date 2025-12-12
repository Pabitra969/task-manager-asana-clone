import React from 'react'

const Navbar = () => {
  const name = "Pabitra Kumar";
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  return (
    <div className='ml-10 mr-10 pt-10 sm:ml-30 sm:mr-30 sm:pt-5 '>
      <p className='pb-3'>{currentDate}</p>
      <h1 className='text-3xl'>Good Morning, {name}</h1>
    </div>
  )
}

export default Navbar