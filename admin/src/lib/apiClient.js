const BASE = process.env.NEXT_PUBLIC_API_URL || "";

export default async function apiClient(
  path,
  { method = "GET", body, headers = {} } = {}
) {
  let token = "";
  let user = null;

  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedUser) user = JSON.parse(storedUser);
  }

  const isFormData = body instanceof FormData;

  if (body && user) {
    if (isFormData) {
      body.append("user", JSON.stringify(user));
    } else {
      body = {
        ...body,
        user,
      };
    }
  }

  const options = {
    method,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      Authorization: token ? `Bearer ${token}` : "",
      ...headers,
    },
  };

  if (body !== undefined) {
    options.body = isFormData ? body : JSON.stringify(body);
  }

  const response = await fetch(`${BASE}${path}`, options);

  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  // Auth failure handling
  if (response.status === 401 || response.status === 403) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    const errorMessage =
      data?.message ||
      data?.error ||
      `Request failed with status ${response.status}`;

    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = data;

    console.error("API ERROR:", {
      status: response.status,
      message: errorMessage,
      response: data,
    });

    throw error;
  }

  return data;
}
