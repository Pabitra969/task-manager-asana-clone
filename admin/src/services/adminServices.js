import apiClient from "@/lib/apiClient";

export const getUsers = () => {
  return apiClient("admin/users");
};

export const getUserForAdmin = (id) => {
  return apiClient("admin/users/all");
};


export const createUser = (data) => {
  return apiClient("admin/addUser", {
    method: "POST",
    body: data,
  });
};

export const updateUser = (id, data) => {
  return apiClient(`admin/updateUsers`, {
    method: "POST",
    body: { user_id:id, ...data },
  });
}


export const deleteUser = (id) => {
  return apiClient(`admin/deleteUsers`, {
    method: "POST",
    body: { user_ids: [id] }
  });
};


export const getAdminDashboard = () => {
  return apiClient("admin/dashboard");
};

export const addProject = (data) => {
  return apiClient("projects/create", {
    method: "POST",
    body: data,
  });
};

export const updateProject = (id, data) => {
  console.log(data);
  console.log(id);

  return apiClient(`projects/update/${id}`, {
    method: "POST",
    body: {project_id : id, ...data}
  });
};

export const deleteProject = (id) => {
  return apiClient(`projects/delete/${id}`, {
    method: "DELETE",
    body: {project_id: id}
  });
};

export const getTasksByProject = (id) => {
  return apiClient(`tasks/${id}/tasks`);
};

export const addTaskByProjectId = (data, id) => {
  return apiClient(`tasks/${id}/create`, {
    method: "POST",
    body: data,
  });
};

export const getProjectById = (id) => {
  return apiClient(`projects/${id}`);
};

export const deleteTaskByProjectId = (taskId) => {
  return apiClient(`tasks/delete/${taskId}`, {
    method: "DELETE",
    body: { task_id: taskId },
  });
};

export const updateTaskByProjectId = (taskId, data) => {
  return apiClient(`tasks/update/${taskId}`, {
    method: "POST",
    body: data,
  });
};

export const getAllUsers = () => {
  return apiClient("admin/users");
};

export const addAssignee = (data, id) => {
  return apiClient(`tasks/update/${id}`, {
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

export const deleteComment = (id) => {
  return apiClient(`comments/delete/${id}`, {
    method: "POST",
    body: { comment_id: id },
  });
};

export const getFilesByTaskId = (id) => {
  return apiClient(`tasks/${id}/files`);
};

export const getAllTasks = () => {
  return apiClient("tasks/all");
};

export const getAllProjects = () => {
  return apiClient("projects/all");
};

export const getStatuses = () => {
  return apiClient("statuses");
};

export const getAllStatuses = () => {
  return apiClient("statuses");
};  