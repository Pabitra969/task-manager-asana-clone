import apiClient from "@/lib/apiClient";

export const logoutUser = () =>
  apiClient("users/logout", {
    method: "POST",
  });

export const signupUser = (credentials) =>
  apiClient("users/signup", {
    method: "POST",
    body: credentials,
  });

export const loginUser = (credentials) =>
  apiClient("users/login", {
    method: "POST",
    body: credentials,
  });