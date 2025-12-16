"use client"
import React, { useState, useEffect } from 'react'
import Navbar from './Navbar'
import { getTasksForUser } from '@/services/userServices';
import Link from 'next/link';
import TaskModal from '../overlay/modalContainer/Taskmodal';


const Task = () => {

  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(false);
  const [currTast, setCurrTast] = useState(null);
  const [user, setUser] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const userData = JSON.parse(user);
      setUser(userData);
      console.log(userData);
    }
  }, [])
  


  const updateTaskInList = (updatedTask) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.task_id === updatedTask.task_id ? updatedTask : t
      )
    );
    setCurrTast(updatedTask);
  };


  // fetch the task at the loading of the project
  useEffect(() => {
    getTasksForUser().then((data) => {
      const task = data.tasks.map((task) => ({
        ...task,
        status: data.statuses.find((status) => status.status_id === task.status_id),
      }));
      setTasks(task);
      console.log(tasks);
    });
  }, [])
  
  
  // task handler to add description and assign the user also change the due date and status
  const currentTaskHandler = (task_id) => {
    setEditTask(true);
    setCurrTast(tasks.find((task) => {
      if (task.task_id === task_id) return task;
    }));
  }


  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar user={user}/>
        <div className='ml-10 mr-10 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-linear-to-l from-cardBackground to-gradientRight max-h-[75vh] min-h-[75vh] overflow-y-auto custom-scrollbar border rounded-2xl border-[#505051] '>
          
          <div className='pl-10 text-xl font-bold sticky top-0 z-10 bg-linear-to-l from-cardBackground to-gradientRight h-14 flex items-center gap-5'>
            <Link href={"#"}>
              <div className='hover:cursor-pointer text-blue-400'>My Tasks</div>
            </Link>
            <Link href={"/taskboard"}>
              <div className='hover:cursor-pointer'>Task Board</div>
            </Link>
          </div>

          <div>
            {/* Existing tasks list */}
            {tasks.map((item) => (
              <div 
                key={item.task_id} 
                className='pl-10 w-full h-12 flex items-center justify-between space-x-4 hover:bg-[#46484a] transition-all duration-300 border-[0.5px] border-t-0 border-l-0 border-r-0 border-[#646464]'
              >
                <div className='flex items-center gap-4'>
                  {/* Checkbox */}
                  <div className='h-4 w-4 rounded-full border border-[#646464] flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                    <svg viewBox="0 -0.5 25 25" fill="none">
                      <path d="M5.5 12.5L10.167 17L19.5 8" stroke="#646464" strokeWidth="1.5" />
                    </svg>
                  </div>
                  {/* Title */}
                  <p className={`hover:cursor-pointer`} onClick={() => currentTaskHandler(item.task_id)}>{item.title}</p>
                </div>
                {/* STATUS ICON */}
                <div className='flex items-center pr-10 gap-3'>
                  <div className={`h-3 w-3 rounded-full`} style={{backgroundColor: item.status?.status_color}}></div>
                  <p>{item.status?.status_name}</p>
                </div>
              </div>

            ))}

          </div>

        </div>
      </div>

      {editTask && currTast && (
        <TaskModal open={editTask} onClose={() => setEditTask(false)} task={currTast} setCurrTast={setCurrTast} updateTaskInList={updateTaskInList} />
      )}

    </section>
  )
}

export default Task;