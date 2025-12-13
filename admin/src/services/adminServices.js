import apiClient from "@/lib/apiClient";

export const getUsers = () => {
  return apiClient("admin/users");
};

export const createUser = (data) => {
  return apiClient("admin/addUser", {
    method: "POST",
    body: data,
  });
};

export const updateUser = (id, data) => {
  data = {
    user_id: id,
    ...data
  }
  return apiClient(`admin/updateUsers`, {
    method: "POST",
    body: data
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
