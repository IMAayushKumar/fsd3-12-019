import React, { useState } from "react";

const Login19 = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    console.log({ username, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-slate-200 p-8 space-y-5"
      >
        <h2 className="text-2xl font-semibold text-slate-900 text-center">
          Login form
        </h2>

        <div className="space-y-1.5">
          <label
            htmlFor="uname"
            className="block text-sm font-medium text-slate-700"
          >
            Username
          </label>
          <input
            id="uname"
            type="text"
            name="uname"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Enter username"
            autoComplete="username"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="upass"
            className="block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <input
            id="upass"
            type="password"
            name="upass"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 cursor-pointer transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login19;
