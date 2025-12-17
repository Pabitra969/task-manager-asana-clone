"use client"
import React, { useState, useRef, useEffect } from 'react'
import Navbar from './Navbar'
import { useRouter } from "next/navigation";
import { getTasksByProject, addTaskByProjectId, deleteTaskByProjectId, getProjectById, updateTaskByProjectId, getAllTasks, getAllUsers, getAdminDashboard} from '@/services/adminServices';
import Link from 'next/link';
import TaskModal from '../overlay/modalContainer/Taskmodal';
import FilterDropdown from '@/app/components/FilterDropdown';



const AllTasks = () => {

  const [addTask, setAddTask] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [allProjects, setAllProjects] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [projectName, setProjectName] = useState("");
  const [statuses, setstatuses] = useState(null);
  const [editTask, setEditTask] = useState(false);
  const [currTast, setCurrTast] = useState(null);
  const [filterProjectId, setFilterProjectId] = useState("all");
  const [filterStatusId, setFilterStatusId] = useState("all");
  const [filterUserId, setFilterUserId] = useState("all");


  const filteredTasks = tasks.filter((task) => {
    const projectMatch =
      filterProjectId === "all" ||
      task.project_id === Number(filterProjectId);

    const statusMatch =
      filterStatusId === "all" ||
      task.status?.status_id === Number(filterStatusId);

    const userMatch =
      filterUserId === "all" ||
      (filterUserId === "unassigned" && !task.assigned_to) ||
      task.assigned_to?.user_id === Number(filterUserId);

    return projectMatch && statusMatch && userMatch;
  });



  const inputRef = useRef(null);
  const editRef = useRef(null);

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
    getAdminDashboard().then((data) => {
      setAllProjects(data.projects);
      setstatuses(data.statuses);
    });
  }, []);

  useEffect(() => {
    getAllUsers().then((data) => {
      console.log(data);
      setUsers(data);
    });
  }, []);
  

  useEffect(() => {
  console.log("users state updated:", users);
}, [users]);


  useEffect(() => {
    if (!statuses || users.length === 0 || allProjects.length === 0) return;

    getAllTasks().then((data) => {
      const mappedTasks = data.map((task) => ({
        ...task,

        // map status
        status:
          statuses.find(
            (status) => status.status_id === task.status_id
          ) || null,

        // map assigned user
        assigned_to:
          users.find(
            (user) => user.user_id === task.assigned_user_id
          ) || null,

        // map project
        project:
          allProjects.find(
            (project) => project.project_id === task.project_id
          ) || null,
      }));

      setTasks(mappedTasks);
    });
  }, [statuses, users, allProjects]);


  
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
          addTaskByProjectId({title:newTask }, projectId).then((data) => {
            data = {status:statuses.find((status) => status.status_id === data.status_id), ...data} 
            setTasks([data, ...tasks]);
          });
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
  }, [addTask, newTask, tasks]);

  const startEditing = (task_id, title) => {
    setEditIndex(task_id);
    setEditText(title);
    setTimeout(() => editRef.current?.focus(), 50);
  };

  const saveEdit = () => {
    if (editText.trim() !== "") {
      const updated = tasks.map((task) =>
        task.task_id === editIndex ? { ...task, title: editText } : task
      );
      updateTaskByProjectId(editIndex,{title:editText });
      setTasks(updated);
    }
    setEditIndex(null);
  };

  const confirmDelete = () => {
    const updated = tasks.filter((task) => task.task_id !== deleteIndex);
    deleteTaskByProjectId(deleteIndex);
    setTasks(updated);
    setDeleteIndex(null);
  };

  // task handler to add description and assign the user also change the due date and status
  const currentTaskHandler = (task_id) => {
    setEditTask(true);
    setCurrTast(tasks.find((task) => {
      if (task.task_id === task_id) return task;
    }));
  }

  const addTaskByEnter = async () => {
    addTaskByProjectId({title:newTask }, projectId).then((data) => {
      data = {status:statuses.find((status) => status.status_id === data.status_id), ...data} 
      setTasks([data, ...tasks]);
    });
  }


  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar/>
        <div className='ml-10 mr-10 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-linear-to-l from-cardBackground to-gradientRight max-h-[75vh] min-h-[75vh] overflow-y-auto custom-scrollbar border rounded-2xl border-[#505051] '>
          
          <div className='sticky top-0 z-30 flex items-center justify-between bg-linear-to-l from-cardBackground to-gradientRight'>
            <div className='pl-10 text-xl font-bold sticky top-0 z-10 h-14 flex items-center gap-5'>
              <Link href={"/dashboard"}>
                <div className='hover:cursor-pointer'>Your Projects</div>
              </Link>
              <Link href={'/users'}>
                <div className='cursor-pointer'>Users</div>
              </Link>
              <Link href={'#'}>
                <div className='cursor-pointer text-blue-400'>All Tasks</div>
              </Link>
            </div>
            {/* FILTERS */}
            <div className="pr-10 h-14 flex items-center gap-6 sticky top-14  ">
              <div className="flex gap-3 text-sm">
                {/* Project */}
                <FilterDropdown
                  label="Project"
                  allLabel="All Projects"
                  value={filterProjectId}
                  onChange={setFilterProjectId}
                  options={allProjects.map((p) => ({
                    value: p.project_id,
                    label: p.name,
                  }))}
                />

                {/* Status */}
                <FilterDropdown
                  label="Status"
                  allLabel="All Status"
                  value={filterStatusId}
                  onChange={setFilterStatusId}
                  options={statuses?.map((s) => ({
                    value: s.status_id,
                    label: s.status_name,
                  })) || []}
                />

                {/* User */}
                <FilterDropdown
                  label="User"
                  allLabel="All Users"
                  value={filterUserId}
                  onChange={setFilterUserId}
                  options={[
                    {
                      value: "unassigned",
                      label: "Unassigned",
                    },
                    ...users.map((u) => ({
                      value: u.user_id,
                      label: `${u.first_name} ${u.last_name}`,
                      user: u,
                    })),
                  ]}
                  renderLabel={(opt) => (
                    <div className="flex items-center gap-2">
                      {opt.value === "unassigned" ? (
                        <div className="h-5 w-5 rounded-full bg-gray-600 flex items-center justify-center text-[10px] font-bold">
                          —
                        </div>
                      ) : (
                        <div className="h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">
                          {opt.label
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                      )}
                      <span>{opt.label}</span>
                    </div>
                  )}
                />


              </div>
            </div>
          </div>



          <div>

            {/* Add new task button */}
            {/* <div 
              className='pl-10 w-full h-12 flex items-center space-x-4 hover:bg-[#46484a] transition-all duration-300 border-[0.5px] border-t-0 border-l-0 border-r-0 border-[#646464] sticky top-14 z-10 bg-linear-to-l from-cardBackground to-gradientRight '
              onClick={addTaskHandler}
            >
              <div className='h-5 w-5 flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M5 11C4.45 11 4 10.55 4 10C4 9.45 4.45 9 5 9H15C15.55 9 16 9.45 16 10C16 10.55 15.55 11 15 11H5Z" fill="#9e9e9e"/>
                  <path d="M9 5C9 4.45 9.45 4 10 4C10.55 4 11 4.45 11 5V15C11 15.55 10.55 16 10 16C9.45 16 9 15.55 9 15V5Z" fill="#9e9e9e"/>
                </svg>
              </div>
              <p className='hover:cursor-pointer'>add new tasks</p>
            </div> */}

            {/* Input box for new task */}
            {/* {addTask && (
              <div 
                className='pl-10 w-full h-12 flex items-center space-x-4 bg-black transition-all duration-300 border-[0.5px] border-t-0 border-l-0 border-r-0 border-[#646464]'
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
                        addTaskByEnter();
                        setNewTask("");
                        setAddTask(false);
                      } else {
                        setAddTask(false);
                      }
                    } else if (e.key === "Escape") {
                      setNewTask("");
                      setAddTask(false);
                    }
                  }}
                  className='bg-transparent outline-none border-none text-white w-1/2'
                  placeholder="New task..."
                />
              </div>
            )} */}

            {/* Existing tasks list */}
            {filteredTasks.map((item) => (
              <div 
                key={item.task_id} 
                className='pl-10 w-full h-12 flex items-center space-x-4 hover:bg-[#46484a] transition-all duration-300 border-[0.5px] border-t-0 border-l-0 border-r-0 border-[#646464]'
              >
                {/* Checkbox */}
                <div className='h-4 w-4 rounded-full border border-[#646464] flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                  <svg viewBox="0 -0.5 25 25" fill="none">
                    <path d="M5.5 12.5L10.167 17L19.5 8" stroke="#646464" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* Title */}
                {editIndex === item.task_id ? (
                  <input
                    ref={editRef}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit();
                    }}
                    className="bg-transparent outline-none text-white md:w-2xl sm:w-xl "
                  />
                ) : (
                  <p className={`hover:cursor-pointer`} onClick={() => currentTaskHandler(item.task_id)}>{item.title}</p>
                )}


                {/* RIGHT SIDE ICONS */}
                <div className="flex items-center space-x-4 ml-auto pr-10">
                  {/* STATUS ICON */}
                  <div className={`h-3 w-3 rounded-full`} style={{backgroundColor: item.status.status_color}}></div>
                  <p>{item.status.status_name}</p>

                  {/* EDIT ICON */}
                  <div className='hover:cursor-pointer ' onClick={() => startEditing(item.task_id, item.title)}
>
                    <svg
                      fill="#646464"
                      height="22"
                      width="22"
                      viewBox="-34.89 -34.89 418.66 418.66"
                      stroke="#646464"
                      className=''
                    >
                      <g>
                        <path d="M333.988,11.758l-0.42-0.383C325.538,4.04,315.129,0,304.258,0c-12.187,0-23.888,5.159-32.104,14.153L116.803,184.231 c-1.416,1.55-2.49,3.379-3.154,5.37l-18.267,54.762c-2.112,6.331-1.052,13.333,2.835,18.729c3.918,5.438,10.23,8.685,16.886,8.685 c2.879,0,5.693-0.592,8.362-1.76l52.89-23.138c1.923-0.841,3.648-2.076,5.063-3.626L336.771,73.176 C352.937,55.479,351.69,27.929,333.988,11.758z"></path>
                        <path d="M303.85,138.388c-8.284,0-15,6.716-15,15v127.347c0,21.034-17.113,38.147-38.147,38.147H68.904 c-21.035,0-38.147-17.113-38.147-38.147V100.413c0-21.034,17.113-38.147,38.147-38.147h131.587c8.284,0,15-6.716,15-15 s-6.716-15-15-15H68.904c-37.577,0-68.147,30.571-68.147,68.147v180.321c0,37.576,30.571,68.147,68.147,68.147h181.798 c37.576,0,68.147-30.571,68.147-68.147V153.388C318.85,145.104,312.134,138.388,303.85,138.388z"></path>
                      </g>
                    </svg>
                  </div>


                  {/* DELETE ICON */}
                  <div className='hover:cursor-pointer hover:bg-red-600 rounded-xs h-6 w-6 flex items-center justify-center' onClick={() => setDeleteIndex(item.task_id)}
                  >
                    <svg width="20px" height="20px" viewBox="0 0 1024 1024" className="icon" version="1.1" fill="#646464" stroke="#646464"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M960 160h-291.2a160 160 0 0 0-313.6 0H64a32 32 0 0 0 0 64h896a32 32 0 0 0 0-64zM512 96a96 96 0 0 1 90.24 64h-180.48A96 96 0 0 1 512 96zM844.16 290.56a32 32 0 0 0-34.88 6.72A32 32 0 0 0 800 320a32 32 0 1 0 64 0 33.6 33.6 0 0 0-9.28-22.72 32 32 0 0 0-10.56-6.72zM832 416a32 32 0 0 0-32 32v96a32 32 0 0 0 64 0v-96a32 32 0 0 0-32-32zM832 640a32 32 0 0 0-32 32v224a32 32 0 0 1-32 32H256a32 32 0 0 1-32-32V320a32 32 0 0 0-64 0v576a96 96 0 0 0 96 96h512a96 96 0 0 0 96-96v-224a32 32 0 0 0-32-32z" fill="#646464"></path><path d="M384 768V352a32 32 0 0 0-64 0v416a32 32 0 0 0 64 0zM544 768V352a32 32 0 0 0-64 0v416a32 32 0 0 0 64 0zM704 768V352a32 32 0 0 0-64 0v416a32 32 0 0 0 64 0z" fill="#646464"></path></g></svg>
                  </div>
                  
                </div>
              </div>

            ))}

          </div>

        </div>
      </div>

      {deleteIndex !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1c1c1c] p-5 rounded-xl border border-gray-600">
            <p className="text-white mb-4">Are you sure you want to delete this task?</p>

            <div className="flex justify-between">
              <button 
                className="px-4 py-2 bg-gray-600 rounded-lg"
                onClick={() => setDeleteIndex(null)}
              >
                Cancel
              </button>

              <button 
                className="px-4 py-2 bg-red-600 rounded-lg"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}


      {editTask && currTast && (
        <TaskModal open={editTask} onClose={() => setEditTask(false)} projectname={currTast.project.name} task={currTast} setCurrTast={setCurrTast} updateTaskInList={updateTaskInList} />
      )}

    </section>
  )
}

export default AllTasks;