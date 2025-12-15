"use client";

import Assineedropdown from "@/app/components/Assineedropdown";
import { X } from "lucide-react";
import { updateTaskByProjectId } from "@/services/adminServices";
import { useState, useEffect } from "react";

export default function TaskModal({ open, onClose, projectname, task, setCurrTast, updateTaskInList }) {
  if (!open) return null;

  const [description, setDescription] = useState(task.description || "");

  useEffect(() => {
    if (open) {
      setDescription(task.description || "");
    }
  }, [open, task.description]);


  const handleDescriptionChange = async (e) => {
    const value = e.target.value;
    setDescription(value);

    await updateTaskByProjectId(task.task_id, {
      ...task,                 
      description: value,      
    });

    updateTaskInList(updatedTask);

    setCurrTast((prev) => ({
      ...prev,
      description: value,
    }));
  };


  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="w-full max-w-4xl max-h-[90vh]
          bg-linear-to-l from-gradientRight to-cardBackground
          overflow-y-auto text-white
          rounded-2xl border-[1px] border-[#505051]
          flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className=" bg-linear-to-l from-gradientRight to-cardBackground flex items-center justify-between px-6 py-4 border-b border-[#505051] sticky top-0 z-10 rounded-t-2xl">
            <h2 className="text-xl font-semibold">{task.title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
            {/* Assignee */}
            <div>
              <Assineedropdown taskProp={task}/>
            </div>

            {/* Project */}
            <div>
              <p className="text-sm text-[#ADB0B8]">Project</p>
              <span className="inline-block mt-1 px-3 py-1 text-sm rounded-full bg-[#151516]">
                {projectname} · Backlog
              </span>
            </div>

            {/* Description */}
            <div>
              <p className="text-sm text-[#ADB0B8] mb-2">Description</p>

              <textarea
                placeholder="Add Description ..."
                value={description}
                rows={4}
                className="
                  w-full
                  bg-black/35
                  border border-[#565656]
                  rounded-lg
                  p-3
                  text-sm
                  text-white
                  resize-none
                  focus:outline-none
                  focus:border-[#ADB0B8]
                "
                onChange={handleDescriptionChange}
              />
            </div>


            {/* Comments */}
            <div>
              <p className="text-sm text-[#ADB0B8] mb-2">Comments</p>
              <input
                placeholder="Add a comment..."
                className="w-full bg-black/35 border border-[#565656] rounded-lg p-3 focus:outline-none focus:border-[#ADB0B8]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Reusable Field Component */
function Field({ label, value, badge }) {
  return (
    <div className="bg-black/30 p-3 rounded-lg">
      <p className="text-xs text-[#ADB0B8]">{label}</p>
      <p
        className={`mt-1 ${
          badge
            ? "inline-block px-2 py-1 rounded bg-green-700 text-xs"
            : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
