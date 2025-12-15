import React from 'react'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'



const Assineedropdown = () => {
  const users = [
    "Pabitra Kumar Ghorai",
    "Debjit Ghosh",
    "Amit Kumar",
    "Rahul Sharma",
  ];
  
  const [open, setOpen] = useState(false);
  const [assignee, setAssignee] = useState(users[0]);


  return (
    <div className="relative w-64">
      {/* Label */}
      <p className="text-sm text-[#ADB0B8] mb-1">Assignee</p>

      {/* Selected value */}
      <button
        onClick={() => setOpen(!open)}
        className="
          w-full flex items-center justify-between
          bg-black border border-[#565656]
          rounded-lg px-3 py-2
          text-left text-sm
          hover:border-[#ADB0B8]
        "
      >
        {assignee}
        <ChevronDown size={16} className="text-gray-400" />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute z-20 mt-2 w-full
            bg-[#1c1c1c]
            border border-[#565656]
            rounded-lg shadow-lg
            max-h-48 overflow-y-auto
          "
        >
          {users.map((user) => (
            <div
              key={user}
              onClick={() => {
                setAssignee(user);
                setOpen(false);
              }}
              className="
                px-3 py-2 text-sm cursor-pointer
                hover:bg-black/40
              "
            >
              {user}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Assineedropdown
