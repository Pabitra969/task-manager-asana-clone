"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { getAllUsers } from "@/services/adminServices";

const Assineedropdown = () => {
  const [users, setUsers] = useState([]);
  const [assignee, setAssignee] = useState(null);
  const [open, setOpen] = useState(false);

  // Fetch users
  useEffect(() => {
    getAllUsers().then((data) => {
      setUsers(data);
    });
  }, []);

  // Set default assignee when users load
  useEffect(() => {
    if (users.length > 0 && !assignee) {
      setAssignee(users[0]);
    }
  }, [users, assignee]);

  return (
    <div className="relative w-64">
      {/* Label */}
      <p className="text-sm text-[#ADB0B8] mb-1">Assignee</p>

      {/* Selected value */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="
          w-full flex items-center justify-between
          bg-black border border-[#565656]
          rounded-lg px-3 py-2
          text-left text-sm
          hover:border-[#ADB0B8]
        "
      >
        {assignee
          ? `${assignee.first_name} ${assignee.last_name}`
          : "Select assignee"}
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
              key={user.user_id}
              onClick={() => {
                setAssignee(user);
                setOpen(false);
              }}
              className="
                px-3 py-2 text-sm cursor-pointer
                hover:bg-black/40
              "
            >
              {user.first_name} {user.last_name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Assineedropdown;
