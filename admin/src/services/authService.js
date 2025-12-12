import apiClient from "@/lib/apiClient";

export const loginUser = (credentials) =>
  apiClient("users/login", {
    method: "POST",
    body: credentials,
  });

  