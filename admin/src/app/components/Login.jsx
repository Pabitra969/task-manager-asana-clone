"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/authService";

const Login = () => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      router.push("/dashboard");
    }
  }, []);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear old errors

    try {
      const res = await loginUser(form);

      // Save token
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      // Redirect to your dashboard
      router.push("/dashboard"); // change to /dashboard if needed
    } catch (err) {
      setError(err.message || "Invalid credentials");
    }
  };

  return (
    <section className="h-screen bg-linear-to-tr from-gradientLeft to-gradientRight">
      <div className='container-custom mx-auto'>
        <div className="pt-10">
          <img src="logo.png" alt="Your Company" className="mx-auto h-10 w-auto" />
        </div>
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
              Sign in to your account
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={handleSubmit} className="space-y-6">

              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-medium text-gray-100">
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white placeholder:text-gray-500 outline-1 outline-white/10 focus:outline-indigo-500"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-gray-100">
                    Password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    type="password"
                    required
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white placeholder:text-gray-500 outline-1 outline-white/10 focus:outline-indigo-500"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400"
                >
                  Sign in
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Login;
