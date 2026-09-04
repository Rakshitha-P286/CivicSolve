import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      console.log("LOGIN FORM:", form);

      const response = await API.post(
        "/auth/login",
        form
      );

      console.log("LOGIN RESPONSE:", response.data);

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setMessage("Login successful! 🎉");

      navigate("/dashboard");

    } catch (error) {
      console.error("LOGIN ERROR:", error);
      console.error(
        "SERVER RESPONSE:",
        error.response?.data
      );

      setMessage(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <h1 className="text-4xl font-bold text-blue-600 text-center">
          CivicSolve
        </h1>

        <h2 className="mt-6 text-3xl font-bold">
          Welcome Back
        </h2>

        <p className="mt-2 text-slate-500">
          Login to continue to CivicSolve.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div>
            <label className="mb-2 block font-semibold">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {message && (
          <div className="mt-5 rounded-lg bg-slate-100 p-4 text-center font-medium">
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-slate-500">
          Don't have an account?
        </p>

        <button
          onClick={() => navigate("/register")}
          className="mt-2 w-full rounded-lg border border-blue-600 p-3 font-semibold text-blue-600"
        >
          Create Account
        </button>

      </div>

    </div>
  );
}

export default Login;
