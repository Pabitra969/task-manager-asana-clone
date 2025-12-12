const BASE = process.env.NEXT_PUBLIC_API_URL || "";

export default async function apiClient(
  path,
  { method = "GET", body, headers = {} } = {}
) {
  let token = "";
  let user = null;

  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
    user = localStorage.getItem("user");
    if (user) user = JSON.parse(user);
  }

  // Inject user object into body automatically (for admin validation)
  if (body) {
    body = { 
      ...body,
      user   // attaches user info to all POST/PUT/PATCH requests
    };
  }

  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
      ...headers,
    },
  };

  if (body !== undefined) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE}${path}`, options);

  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  // Unauthorized? Redirect to login
  if (response.status === 401 || response.status === 403) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    const error = new Error(data?.message || "API Request Failed");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
