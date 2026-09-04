import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "citizen",
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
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
    setSuccess(false);

    console.log("🔥 REGISTER BUTTON CLICKED");
    console.log("FORM DATA:", form);

    try {
      const response = await API.post("/auth/register", form);

      console.log("✅ REGISTER RESPONSE:", response.data);

      setMessage(
        response.data.message || "User registered successfully! 🎉"
      );

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        password: "",
        role: "citizen",
      });

    } catch (error) {
      console.error("❌ REGISTER ERROR:", error);

      console.log("SERVER RESPONSE:", error.response?.data);

      setMessage(
        error.response?.data?.message ||
        "Registration failed"
      );

      setSuccess(false);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between">

          <button
            onClick={() => navigate("/")}
            className="text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            ← Back
          </button>

        </div>

        <h1 className="mt-4 text-3xl font-bold text-blue-600">
          CivicSolve 🚀
        </h1>

        <h2 className="mt-2 text-2xl font-bold">
          Create Account
        </h2>

        <p className="mt-2 text-slate-500">
          Join the CivicSolve community.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4"
        >

          {/* Name */}
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          {/* Email */}
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          {/* Password */}
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            minLength="6"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          {/* Role */}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="citizen">
              Citizen
            </option>

            <option value="student">
              Student
            </option>

            <option value="faculty">
              Faculty
            </option>

            <option value="industry">
              Industry Expert
            </option>
          </select>

          {/* Register */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        {/* Message */}
        {message && (
          <div
            className={`mt-4 rounded-lg p-4 text-center ${
              success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        {/* Login after registration */}
        <div className="mt-6 border-t pt-5 text-center">

          <p className="text-slate-500">
            Already have an account?
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-2 font-semibold text-blue-600 hover:text-blue-800"
          >
            Login here →
          </button>

        </div>

      </div>

    </div>
  );
}

export default Register;