"use client"
import { useEffect, useState } from 'react' 
import React from 'react'
import Navbar from './Navbar'
import Link from 'next/link'
import { getTasksForUser, getAllStatuses } from '@/services/userServices';
import KanbanColumn from './KanbanColumn';
import KanbanCard from './KanbanCard'
import { DndContext, useDrag, useDrop, useSortable, closestCorners } from "@dnd-kit/core";
import { updateTaskByProjectId } from '@/services/userServices';

const KanbanBoard = () => {
  const [user, setUser] = useState(null);
  const [statuses, setStatuses] = useState([]);
  const [tasks, setTasks] = useState([]);

  const handleDragEnd = ({ active, over }) => {
  if (!over) return;

  const taskId = Number(active.id.replace("task-", ""));
    const newStatusId = Number(over.id.replace("status-", ""));

    // Same column → do nothing
    const task = tasks.find((t) => t.task_id === taskId);
    if (!task || task.status_id === newStatusId) return;

    // 1️⃣ Optimistic UI update
    setTasks((prev) =>
      prev.map((t) =>
        t.task_id === taskId
          ? { ...t, status_id: newStatusId }
          : t
      )
    );

    // 2️⃣ Backend update
    updateTaskByProjectId(taskId, {
      ...task,
      status_id: newStatusId,
    });
  };

  // load the user
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const userData = JSON.parse(user);
      setUser(userData);
      console.log(userData);
    }
  }, [])

  // fetch the task at the loading of the project
    useEffect(() => {
      getTasksForUser().then((data) => {
        const tasks = data.tasks.map((task) => ({
          ...task,
          status: data.statuses.find((status) => status.status_id === task.status_id),
        }));
        setTasks(tasks);
      });
    }, [])

    // fetch the statuses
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

      const tasksByStatus = statuses.reduce((acc, status) => {
        acc[status.status_id] = [];
        return acc;
      }, {});

      tasks.forEach((task) => {
        if (tasksByStatus[task.status_id]) {
          tasksByStatus[task.status_id].push(task);
        }
      });











  return (
    <section className='bg-linear-to-tr from-gradientLeft to-gradientRight min-h-screen'>
      <div className='container-custom mx-auto'>
        <Navbar user={user} />

        <div className='ml-10 mr-10 mt-5 sm:ml-30 sm:mr-30 sm:mt-5 bg-linear-to-l from-cardBackground to-gradientRight max-h-[75vh] min-h-[75vh] overflow-y-auto custom-scrollbar border rounded-2xl border-[#505051] '>
          <div className='pl-10 text-xl font-bold sticky top-0 z-10 bg-linear-to-l from-cardBackground to-gradientRight h-14 flex items-center gap-5'>
            <Link href={"/home"}>
              <div className='hover:cursor-pointer'>My Tasks</div>
            </Link>
            <Link href={"#"}>
              <div className='hover:cursor-pointer text-blue-400'>Task Board</div>
            </Link>
          </div>


          <DndContext 
            collisionDetection={closestCorners}
            onDragEnd={handleDragEnd}
          >
            {/* Kanban Board */}
            <div className="flex gap-6 p-6 overflow-x-auto">
              {statuses.map((status) => (
                <KanbanColumn
                  key={status.status_id}
                  status={status}
                  tasks={tasksByStatus[status.status_id] || []}
                />
              ))}
            </div>
          </DndContext>
        </div>

      </div>
    </section>
  )
}

export default KanbanBoard