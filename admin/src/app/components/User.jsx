"use client"
import React, { useState, useRef, useEffect } from 'react'
import Navbar from './Navbar'
import { createUser, getUsers, deleteUser, updateUser, getUserForAdmin} from '@/services/adminServices'
import Link from 'next/link'

const User = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUserForAdmin().then((data) => {
      setUsers(data);
      console.log(data);
    });
  }, []);

  const [showEditModal, setShowEditModal] = useState(false);

  const [editUser, setEditUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    account_status: "inactive"
  });


  const [showAddModal, setShowAddModal] = useState(false);

  const [newUser, setNewUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    account_status: "inactive"
  });


  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const inputRef = useRef(null);

  const addUserHandler = (newUser) => {
    createUser(newUser).then((data) => {
      setUsers([data.user, ...users]);
      setShowAddModal(false);
    });
    setTimeout(() => inputRef.current?.focus(), 50);
  };


  const confirmDelete = () => {
    deleteUser(users[deleteIndex].user_id).then(() => {
      const updated = users.filter((_, i) => i !== deleteIndex);
      setUsers(updated);
      setDeleteIndex(null);
    });
  };

  const updateUserHandler = (id, user) => {
  updateUser(id, user).then((data) => {
    const updatedUsers = users.map((u) =>
      u.user_id === id ? data.user : u
    );

    setUsers(updatedUsers);
    setShowEditModal(false);
  });
};

  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar/>
        <div className='ml-10 mr-10 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-linear-to-l from-cardBackground to-gradientRight max-h-[75vh] min-h-[75vh] overflow-y-auto custom-scrollbar border rounded-2xl border-[#505051] '>
          
          <div className='pl-10 text-xl font-bold sticky top-0 z-10 bg-linear-to-l from-cardBackground to-gradientRight h-14 flex items-center gap-5'>
            <Link href={"/dashboard"}>
              <div className='hover:cursor-pointer'>Your Projects</div>
            </Link>
            <Link href={'#'}>
              <div className='cursor-pointer text-blue-400'>Users</div>
            </Link>
            <Link href={'/allTasks'}>
              <div className='cursor-pointer'>All Tasks</div>
            </Link>
          </div>

          <div>
            {/* Add new task button */}
            <div 
              className='pl-10 w-full h-12 flex items-center space-x-4 hover:bg-[#46484a] transition-all duration-300 border-[0.5px] border-t-0 border-l-0 border-r-0 border-[#646464] sticky top-14 z-10 bg-linear-to-l from-cardBackground to-gradientRight '
              onClick={() => setShowAddModal(true)}
            >
              <div className='h-5 w-5 flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M5 11C4.45 11 4 10.55 4 10C4 9.45 4.45 9 5 9H15C15.55 9 16 9.45 16 10C16 10.55 15.55 11 15 11H5Z" fill="#9e9e9e"/>
                  <path d="M9 5C9 4.45 9.45 4 10 4C10.55 4 11 4.45 11 5V15C11 15.55 10.55 16 10 16C9.45 16 9 15.55 9 15V5Z" fill="#9e9e9e"/>
                </svg>
              </div>
              <p className='hover:cursor-pointer'>add new User</p>
            </div>

            {/* Existing tasks list */}
            {users.map((item, index) => (
              <div 
                key={index} 
                className='pl-10 w-full h-12 flex items-center space-x-4 hover:bg-[#46484a] 
                          transition-all duration-300 border-[0.5px] border-t-0 border-l-0 
                          border-r-0 border-[#646464]'
              >
                {/* Checkbox */}
                <div className='h-4 w-4 rounded-full border border-[#646464] flex justify-center items-center hover:bg-green-950 hover:border-green-800 hover:cursor-pointer'>
                  <svg viewBox="0 -0.5 25 25" fill="none">
                    <path d="M5.5 12.5L10.167 17L19.5 8" stroke="#646464" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* Title */}
                <p className='hover:cursor-pointer'>{item.first_name}</p>

                {/* RIGHT SIDE ICONS */}
                <div className="flex items-center space-x-4 ml-auto pr-10">
                  {/* Active/Inactive */}
                  <div className='flex items-center gap-3'>
                    <div 
                      className='h-3 w-3 rounded-full border border-[#646464] flex justify-center items-center text-[8px]' 
                      style={{ backgroundColor: item.account_status === 'active' ? '#86efac' : '#ff3535' }}
                    ></div>
                    <p>{item.account_status}</p>
                  </div>

                  {/* EDIT ICON */}
                  <div className='hover:cursor-pointer ' onClick={() => {
                    setEditIndex(index);   // which user is being edited
                    setEditUser({
                      first_name: item.first_name,
                      last_name: item.last_name,
                      email: item.email,
                      password: "",
                      account_status: item.account_status, // ✅ REQUIRED
                    });
                    setShowEditModal(true);
                  }}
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
                  <div className='hover:cursor-pointer hover:bg-red-600 rounded-xs h-6 w-6 flex items-center justify-center' onClick={() => setDeleteIndex(index)}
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
                className="px-4 py-2 bg-gray-600 rounded-lg hover:cursor-pointer"
                onClick={() => setDeleteIndex(null)}
              >
                Cancel
              </button>

              <button 
                className="px-4 py-2 bg-red-600 rounded-lg hover:cursor-pointer"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1c1c1c] p-6 rounded-xl border border-gray-600 w-[350px]">

            <h2 className="text-white text-lg mb-4 font-bold">Edit User</h2>

            {/* FIRST NAME */}
            <input 
              type="text"
              value={editUser.first_name}
              onChange={(e) =>
                setEditUser({ ...editUser, first_name: e.target.value })
              }
              placeholder="First Name"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none focus:ring-0 focus:border-transparent"
            />

            {/* LAST NAME */}
            <input 
              type="text"
              value={editUser.last_name}
              onChange={(e) =>
                setEditUser({ ...editUser, last_name: e.target.value })
              }
              placeholder="Last Name"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none focus:ring-0 focus:border-transparent"
            />

            {/* EMAIL */}
            <input 
              type="email"
              value={editUser.email}
              onChange={(e) =>
                setEditUser({ ...editUser, email: e.target.value })
              }
              placeholder="Email"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none focus:ring-0 focus:border-transparent"
            />

            {/* PASSWORD */}
            <input 
              type="password"
              value={editUser.password}
              onChange={(e) =>
                setEditUser({ ...editUser, password: e.target.value })
              }
              placeholder="Password"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none focus:ring-0 focus:border-transparent"
            />

            {/* STATUS */}
            <div className="mb-4">
              <p className="text-sm text-gray-300 mb-2">Status</p>

              <div className="flex gap-4">
                {/* ACTIVE */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="active"
                    checked={editUser.account_status === "active"}
                    onChange={(e) =>
                      setEditUser({
                        ...editUser,
                        account_status: e.target.value,
                      })
                    }
                  />
                  <span className="text-white">Active</span>
                </label>

                {/* INACTIVE */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="inactive"
                    checked={editUser.account_status === "inactive"}
                    onChange={(e) =>
                      setEditUser({
                        ...editUser,
                        account_status: e.target.value,
                      })
                    }
                  />
                  <span className="text-white">Inactive</span>
                </label>
              </div>
            </div>



            {/* BUTTONS */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  const updated = [...users];
                  updateUserHandler(users[editIndex].user_id, editUser);
                  setShowEditModal(false);
                  setEditIndex(null);
                }}
                className="px-4 py-2 bg-green-600 rounded hover:bg-green-500"
              >
                Update
              </button>
            </div>

          </div>
        </div>
      )}


      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1c1c1c] p-6 rounded-xl border border-gray-600 w-[350px]">

            <h2 className="text-white text-lg mb-4 font-bold">Add User</h2>

            {/* FIRST NAME */}
            <input
              type="text"
              value={newUser.first_name}
              onChange={(e) =>
                setNewUser({ ...newUser, first_name: e.target.value })
              }
              required
              placeholder="First Name"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none"
            />

            {/* LAST NAME */}
            <input
              type="text"
              value={newUser.last_name}
              onChange={(e) =>
                setNewUser({ ...newUser, last_name: e.target.value })
              }
              required
              placeholder="Last Name"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none"
            />

            {/* EMAIL */}
            <input
              type="email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              required
              placeholder="Email"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none"
            />

            {/* PASSWORD */}
            <input
              type="password"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              required
              placeholder="Password"
              className="w-full mb-3 p-2 bg-black border border-gray-600 rounded text-white focus:outline-none"
            />

            {/* BUTTONS */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewUser({
                    first_name: "",
                    last_name: "",
                    email: "",
                    password: "",
                  });
                }}
                className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (
                    !newUser.first_name ||
                    !newUser.last_name ||
                    !newUser.email ||
                    !newUser.password
                  ) {
                    alert("All fields are required!");
                    return;
                  }
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                  if (!emailRegex.test(newUser.email)) {
                    alert("Please enter a valid email address!");
                    return;
                  }

                  // IF VALID → Proceed
                  addUserHandler(newUser);
                  setShowAddModal(false);
                  setNewUser({
                    first_name: "",
                    last_name: "",
                    email: "",
                    password: "",
                  });
                }}
                className="px-4 py-2 bg-green-600 rounded hover:bg-green-500"
              >
                Add User
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  )
}

export default User;