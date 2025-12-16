"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
// import { getAllUsers, updateTaskByProjectId } from "@/services/adminServices";

const Assineedropdown = ({ taskProp }) => {
  const [users, setUsers] = useState([]);
  const [assignee, setAssignee] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data || []);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    };

    fetchUsers();
  }, []);

  // Set initial assignee from task
  useEffect(() => {
    if (!users.length) return;

    const selectedUser = users.find(
      (u) => u.user_id === taskProp?.assigned_user_id
    );

    setAssignee(selectedUser || null);
  }, [users, taskProp?.assigned_user_id]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle selection
  const handleSelect = async (user) => {
    setAssignee(user);
    setOpen(false);

    try {
      await updateTaskByProjectId(taskProp.task_id, {
        ...taskProp,
        assigned_user_id: user ? user.user_id : null,
      });
    } catch (err) {
      console.error("Failed to update assignee", err);
    }
  };

  return (
    <div className="relative w-64 flex gap-3 items-center" ref={dropdownRef}>
      {/* Label */}
      <p className="text-sm text-[#ADB0B8] mb-1">Assignee</p>

      <div>
        {/* Selected */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="
            w-full min-w-50 flex items-center justify-between
            bg-black border border-[#565656]
            rounded-lg px-3 py-2
            text-sm text-white
            hover:border-[#ADB0B8]
            focus:outline-none
          "
        >
          <span>
            {assignee
              ? `${assignee.first_name} ${assignee.last_name}`
              : "Unassigned"}
          </span>
          <ChevronDown
            size={16}
            className={`text-gray-400 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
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
            {/* Unassigned */}
            <div
              onClick={() => handleSelect(null)}
              className="
                px-3 py-2 text-sm cursor-pointer
                text-[#ADB0B8]
                hover:bg-black/40
              "
            >
              Unassigned
            </div>
            {users.map((user) => (
              <div
                key={user.user_id}
                onClick={() => handleSelect(user)}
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
    </div>
  );
};

export default Assineedropdown;
