"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { getAllStatuses, updateTaskByProjectId } from "@/services/userServices";

const StatusDropdown = ({ taskProp, onStatusChange }) => {
  const [statuses, setStatuses] = useState([]);
  const [status, setStatus] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fetch statuses
  useEffect(() => {
    const fetchStatuses = async () => {
      try {
        const data = await getAllStatuses();
        setStatuses(data || []);
      } catch (err) {
        console.error("Failed to fetch statuses", err);
      }
    };

    fetchStatuses();
  }, []);

  // Set initial status from task
  useEffect(() => {
    if (!statuses.length) return;

    const selectedStatus = statuses.find(
      (s) => s.status_id === taskProp?.status_id
    );

    setStatus(selectedStatus || null);
  }, [statuses, taskProp?.status_id]);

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
  const handleSelect = async (newStatus) => {
    setStatus(newStatus);
    setOpen(false);

    const updatedTask = {
      ...taskProp,
      status_id: newStatus.status_id,
      status: newStatus, 
    };

    try {
      await updateTaskByProjectId(taskProp.task_id, {
        status_id: newStatus.status_id,
      });

      onStatusChange?.(updatedTask);
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };


  return (
    <div className="relative w-64 flex gap-3 items-center" ref={dropdownRef}>
      {/* Label */}
      <p className="text-sm text-[#ADB0B8] mb-1">Status</p>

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
            {status ? status.status_name : "No Status"}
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
            {statuses.map((s) => (
              <div
                key={s.status_id}
                onClick={() => handleSelect(s)}
                className="
                  px-3 py-2 text-sm cursor-pointer
                  hover:bg-black/40
                "
              >
                {s.status_name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusDropdown;
