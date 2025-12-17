"use client";

import Assineedropdown from "@/app/components/Assineedropdown";
import StatusDropdown from "@/app/components/StatusDropdown";
import { X, Paperclip } from "lucide-react";
import { updateTaskByProjectId } from "@/services/adminServices";
import { getCommentsByTaskId, addCommentByTaskId, uploadFileAndComment, getFilesByTaskId } from "@/services/adminServices";
import { useState, useEffect, useRef } from "react";

export default function TaskModal({ open, onClose, projectname, task, setCurrTast, updateTaskInList }) {
  if (!open) return null;
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

  const [description, setDescription] = useState(task.description || "");
  const [Comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [attachedFile, setAttachedFile] = useState(null);
  const [attactFileList, setAttachedFileList] = useState([]);
  const fileInputRef = useRef()
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, [])  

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
      let response;

      // case 1: comment only 
      if (!attachedFile) {
        response = await addCommentByTaskId({
          task_id: task.task_id,
          comment_text: newComment,
        });

        // response = comment
        setComments((prev) => [...prev, response]);
      }

      // case 2: comment + file
      else {
        const formData = new FormData();
        formData.append("task_id", task.task_id);
        formData.append("comment_text", newComment);
        formData.append("file", attachedFile);

        response = await uploadFileAndComment(formData);

        // response = { comment, file }
        setComments((prev) => [...prev, response.comment]);
      }

      // reset inputs
      setNewComment("");
      setAttachedFile(null);
      fileInputRef.current.value = "";

    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };

  //helper function to map the comment with the file
  const getFileById = (fileId) => {
  return attactFileList.find((file) => file.file_id === fileId);
};


  // handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachedFile(file);
    }
  };

  // fetch the file details
  useEffect(() => {
    getFilesByTaskId(task.task_id).then((data) => {
      if (data.length > 0) {
        setAttachedFileList(data);
      }
    });
  }, [])
  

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
            <div className="mt-4">
              <StatusDropdown
                taskProp={task}
                onStatusChange={(updatedTask) => {
                  updateTaskInList(updatedTask);
                  setCurrTast(updatedTask);
                }}
              />

            </div>

            {/* Project */}
            <div className="flex gap-3 items-center">
              <p className="text-sm text-[#ADB0B8]">Project</p>
              <span className="inline-block mt-1 px-3 py-1 text-sm rounded-full bg-[#151516]">
                {projectname}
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

            {/* Attached Files */}
            {attactFileList.length > 0 && (
              <div>
                <p className="text-sm text-[#ADB0B8] mb-2">Attachments</p>

                <div className="flex flex-col gap-2">
                  {attactFileList.map((file) => {
                    const isImage = file.mime_type?.startsWith("image/");
                    const fileUrl = `${BACKEND_URL}${file.storage_path}`;

                    return (
                      <div
                        key={file.file_id}
                        className="flex items-center justify-between bg-black/20 border border-[#565656] rounded-lg px-3 py-2"
                      >
                        <div className="flex items-center gap-3">
                          <Paperclip size={14} className="text-[#ADB0B8]" />

                          {isImage ? (
                            <img
                              src={fileUrl}
                              alt={file.file_name}
                              className="w-12 h-12 object-cover rounded"
                            />
                          ) : (
                            <span className="text-xs text-white truncate max-w-[220px]">
                              {file.file_name}
                            </span>
                          )}
                        </div>

                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-400 hover:underline"
                        >
                          View
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}


            {/* Comments */}
            {Comments.map((comment) => {
              const file = getFileById(comment.file_id);
              const isImage = file?.mime_type?.startsWith("image/");
              const fileUrl = file
                ? `${BACKEND_URL}${file.storage_path}`
                : null;

              return (
                <div
                  key={comment.comment_id}
                  className="bg-black/20 p-3 rounded-lg space-y-2"
                >
                  {/* USER INFO */}
                  <div className="flex items-center gap-2 text-xs text-[#ADB0B8]">
                    <span className="font-semibold text-green-400">
                      {comment.user_name || user.first_name + " " + user.last_name}
                    </span>
                    <span>•</span>
                    <span>
                      {new Date(comment.created_at).toLocaleString()}
                    </span>
                  </div>

                  {/* COMMENT TEXT */}
                  <p className="text-sm text-white">
                    {comment.comment_text}
                  </p>

                  {/* FILE PREVIEW */}
                  {file && (
                    <div
                      className="
                        inline-flex items-center gap-3
                        bg-black/30
                        border border-[#565656]
                        rounded-lg
                        px-3 py-2
                        max-w-fit
                      "
                    >
                      <Paperclip size={14} className="text-[#ADB0B8]" />

                      {isImage ? (
                        <img
                          src={fileUrl}
                          alt={file.file_name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      ) : (
                        <span className="text-xs text-white max-w-[140px] truncate">
                          {file.file_name}
                        </span>
                      )}

                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:underline whitespace-nowrap"
                      >
                        View
                      </a>
                    </div>
                  )}
                </div>
              );
            })}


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
