"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { getAllUsers, updateTaskByProjectId } from "@/services/adminServices";

const Assineedropdown = ({taskProp}) => {
  const [task, setTask] = useState(taskProp);
  const [users, setUsers] = useState([]);
  const [assignee, setAssignee] = useState(null);
  const [open, setOpen] = useState(false);
  console.log("this log from Assineedropdown- " +  taskProp)

  // Fetch users
  useEffect(() => {
    getAllUsers().then((data) => {
      setUsers(data);
    });
  }, []);

  // Set default assignee when users load 
  useEffect(() => {
    if (users.length > 0 && !assignee) {
      if(task.assigned_user_id) {
        const user = users.find((user) => user.user_id === task.assigned_user_id);
        setAssignee(user);
      } else {
        setAssignee(null);
      }
    }
  }, [users]);


  const assigneeHandler = () => {
    if (assignee) {
      setTask({ ...task, assigned_user_id: assignee.user_id });
      updateTaskByProjectId(task.task_id, task);
    } else {
      setTask({ ...task, assigned_user_id: null });
    }
  }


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
                assigneeHandler();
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
