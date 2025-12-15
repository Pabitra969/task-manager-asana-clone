"use client";

import Assineedropdown from "@/app/components/Assineedropdown";
import { X, Paperclip } from "lucide-react";
import { updateTaskByProjectId } from "@/services/adminServices";
import { getCommentsByTaskId, addCommentByTaskId} from "@/services/adminServices";
import { useState, useEffect, useRef } from "react";

export default function TaskModal({ open, onClose, projectname, task, setCurrTast, updateTaskInList }) {
  if (!open) return null;

  const [description, setDescription] = useState(task.description || "");
  const [Comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [attachedFile, setAttachedFile] = useState(null);
  const fileInputRef = useRef()

  useEffect(() => {
    if (open) {
      setDescription(task.description || "");
    }
  }, [open, task.description]);

  useEffect(() => {
    getCommentsByTaskId(task.task_id).then((data) => {
      setComments(data);
    });
  }, [task.task_id])
  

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

  const addCommentHandler = async () => {
    // Prevent empty submit
    if (!newComment.trim() && !attachedFile) return;

    try {
      const formData = new FormData();
      formData.append("comment_text", newComment);
      formData.append("task_id", task.task_id);

      if (attachedFile) {
        formData.append("file", attachedFile);
      }

      const data = await addCommentByTaskId(formData);

      // Update UI immediately
      setComments((prev) => [...prev, data]);

      // Reset input states
      setNewComment("");
      setAttachedFile(null);
    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };


  // handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachedFile(file);
    }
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
          rounded-2xl border border-[#505051]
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
            <div className="flex gap-3 items-center">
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
            {Comments?.length > 0 && (
              <div>
                <p className="text-sm text-[#ADB0B8] mb-2">Comments</p>
                <div className="flex flex-col gap-3">
                  {Comments.map((comment) => (
                    <div key={comment.comment_id} className="bg-black/20 p-3 rounded-lg">
                      <p className="text-xs text-white">{comment.comment_text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Comments */}

          <div>
            <p className="text-sm text-[#ADB0B8] mb-2">Add Comments</p>

            {/* File Preview */}
            {attachedFile && (
              <div className="mb-3 flex items-center justify-between bg-black/25 border border-[#565656] rounded-lg px-3 py-2">
                <div className="flex items-center gap-2">
                  <Paperclip size={14} className="text-[#ADB0B8]" />
                  <span className="text-xs text-white truncate max-w-[250px]">
                    {attachedFile.name}
                  </span>
                  <span className="text-[10px] text-[#ADB0B8]">
                    ({(attachedFile.size / 1024).toFixed(1)} KB)
                  </span>
                </div>

                <button
                  onClick={() => setAttachedFile(null)}
                  className="text-[#ADB0B8] hover:text-white"
                  title="Remove file"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Input + Actions */}
            <div className="flex items-center gap-2">
              <input
                value={newComment}
                placeholder="Add a comment..."
                className="flex-1 bg-black/35 border border-[#565656] rounded-lg p-3 text-sm focus:outline-none focus:border-[#ADB0B8]"
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newComment.trim()) {
                    addCommentHandler();
                  }
                }}
              />

              {/* Attachment Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="p-3 rounded-lg bg-black/35 border border-[#565656] hover:border-[#ADB0B8]"
                title="Attach file"
              >
                <Paperclip size={16} className="text-[#ADB0B8]" />
              </button>

              {/* Hidden file input */}
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>


          </div>
        </div>
      </div>
    </>
  );
}
