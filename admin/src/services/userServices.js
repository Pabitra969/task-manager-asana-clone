import apiClient from "@/lib/apiClient";

export const getUsers = () => apiClient("admin/users");

export const createUser = (data) =>
  apiClient("admin/addUser", {
    method: "POST",
    body: data,
  });

export const updateUser = (id, data) =>
  apiClient(`admin/users/${id}`, {
    method: "POST",
    body: data,
  });

export const deleteUser = (id) =>
  apiClient(`admin/deleteUser/${id}`, {
    method: "POST",
  });

