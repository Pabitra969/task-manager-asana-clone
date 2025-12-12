"use client"
import React, { useState, useRef, useEffect } from 'react'
import Navbar from './Navbar'

const Dashboard = () => {
  const [addTask, setAddTask] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [projects, setProjects] = useState([
    { title: "Your project" },
    { title: "Your project" },
    { title: "Your project" },
    { title: "Your project" },
  ]);

  const inputRef = useRef(null);

  // Open input box
  const addTaskHandler = () => {
    setAddTask(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!inputRef.current) return;

      if (!inputRef.current.parentElement.contains(event.target)) {
        if (newTask.trim() !== "") {
          setProjects([{ title: newTask }, ...projects]);
        }
        setNewTask("");
        setAddTask(false);
      }
    };

    if (addTask) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [addTask, newTask, projects]);

  const projectName = "Your Projects";

  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar/>
        <div className='ml-10 mr-10 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-linear-to-l from-cardBackground to-gradientRight max-h-[75vh] min-h-[75vh] overflow-y-auto custom-scrollbar border rounded-2xl border-[#505051] '>
          
          <div className='pl-10 text-xl font-bold sticky top-0 z-10 bg-linear-to-l from-cardBackground to-gradientRight h-14 flex items-center'>
            {projectName}
          </div>



          <div>

            {/* Add new task button */}
            <div 
              className='pl-10 w-full h-12 flex items-center space-x-4 hover:bg-[#46484a] 
                         transition-all duration-300 border-[0.5px] border-t-0 border-l-0 
                         border-r-0 border-[#646464] sticky top-14 z-10 bg-linear-to-l from-cardBackground to-gradientRight '
              onClick={addTaskHandler}
            >
              <div className='h-5 w-5 flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M5 11C4.45 11 4 10.55 4 10C4 9.45 4.45 9 5 9H15C15.55 9 16 9.45 16 10C16 10.55 15.55 11 15 11H5Z" fill="#9e9e9e"/>
                  <path d="M9 5C9 4.45 9.45 4 10 4C10.55 4 11 4.45 11 5V15C11 15.55 10.55 16 10 16C9.45 16 9 15.55 9 15V5Z" fill="#9e9e9e"/>
                </svg>
              </div>
              <p className='hover:cursor-pointer'>add new tasks</p>
            </div>

            {/* Input box for new task */}
            {addTask && (
              <div 
                className='pl-10 w-full h-12 flex items-center space-x-4 bg-black 
                          transition-all duration-300 border-[0.5px] border-t-0 border-l-0 
                          border-r-0 border-[#646464]'
              >
                <div className='h-4 w-4 rounded-full border border-[#646464] flex justify-center items-center'>
                  <svg viewBox="0 -0.5 25 25" fill="none">
                    <path d="M5.5 12.5L10.167 17L19.5 8" stroke="#646464" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                <input
                  ref={inputRef}
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();

                      if (newTask.trim() !== "") {
                        setProjects([{ title: newTask }, ...projects]); // add to front
                      }

                      setNewTask("");
                      setAddTask(false);
                    }
                  }}
                  className='bg-transparent outline-none border-none text-white w-1/2'
                  placeholder="New task..."
                />
              </div>
            )}

            {/* Existing tasks list */}
            {projects.map((item, index) => (
              <div 
                key={index} 
                className='pl-10 w-full h-12 flex items-center space-x-4 hover:bg-[#46484a] 
                           transition-all duration-300 border-[0.5px] border-t-0 border-l-0 
                           border-r-0 border-[#646464]'
              >
                <div className='h-4 w-4 rounded-full border border-[#646464] flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                  <svg viewBox="0 -0.5 25 25" fill="none">
                    <path d="M5.5 12.5L10.167 17L19.5 8" stroke="#646464" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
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

export default Dashboard;
