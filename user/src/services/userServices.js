import apiClient from "@/lib/apiClient";

export const loginUser = (credentials) =>
  apiClient("users/login", {
    method: "POST",
    body: credentials,
  });



export const getTasksForUser = () =>
  apiClient("tasks/user", {
    method: "GET",
  });

export const updateTaskByProjectId = (taskId, data) => {
  return apiClient(`tasks/update/${taskId}`, {
    method: "POST",
    body: data,
  });
};

export const getCommentsByTaskId = (id) => {
  return apiClient(`comments/${id}`);
};

export const addCommentByTaskId = (data) => {
  return apiClient("comments/add", {
    method: "POST",
    body: data,
  });
};

export const uploadFileAndComment = (data) => {
  return apiClient("comments/upload", {
    method: "POST",
    body: data,
  });
};

export const getFilesByTaskId = (id) => {
  return apiClient(`tasks/${id}/files`);
};

export const getAllStatuses = () => {
  return apiClient("statuses/");
};


