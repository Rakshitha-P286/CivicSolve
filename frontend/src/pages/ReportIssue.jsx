import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ReportIssue() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Roads",
    location: "",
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
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first.");
        navigate("/login");
        return;
      }

      const response = await API.post(
        "/issues",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("ISSUE RESPONSE:", response.data);

      setMessage(
        response.data.message ||
          "Issue reported successfully! 🎉"
      );

      setForm({
        title: "",
        description: "",
        category: "Roads",
        location: "",
      });
    } catch (error) {
      console.error("ISSUE ERROR:", error);
      console.error(
        "SERVER RESPONSE:",
        error.response?.data
      );

      setMessage(
        error.response?.data?.message ||
          "Failed to report issue"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}

      <nav className="flex items-center justify-between bg-white px-8 py-4 shadow">

        <h1
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer text-2xl font-bold text-blue-600"
        >
          CivicSolve 🚀
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-lg bg-slate-200 px-4 py-2 font-semibold"
        >
          ← Dashboard
        </button>

      </nav>

      {/* MAIN */}

      <main className="mx-auto max-w-3xl px-6 py-10">

        <div className="rounded-2xl bg-white p-8 shadow-xl">

          <h2 className="text-3xl font-bold">
            Report a Civic Issue
          </h2>

          <p className="mt-2 text-slate-500">
            Report a problem in your community.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* TITLE */}

            <div>
              <label className="mb-2 block font-semibold">
                Issue Title
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Example: Large pothole near college"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            {/* DESCRIPTION */}

            <div>
              <label className="mb-2 block font-semibold">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the problem..."
                rows="5"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            {/* CATEGORY */}

            <div>
              <label className="mb-2 block font-semibold">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value="Roads">
                  Roads & Potholes
                </option>

                <option value="Garbage">
                  Garbage
                </option>

                <option value="Water">
                  Water Supply
                </option>

                <option value="Electricity">
                  Electricity
                </option>

                <option value="Streetlights">
                  Street Lights
                </option>

                <option value="Drainage">
                  Drainage
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            {/* LOCATION */}

            <div>
              <label className="mb-2 block font-semibold">
                Location
              </label>

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Example: MG Road, Bangalore"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading
                ? "Submitting..."
                : "Report Issue"}
            </button>

          </form>

          {/* MESSAGE */}

          {message && (
            <div className="mt-5 rounded-lg bg-slate-100 p-4 text-center font-medium">
              {message}
            </div>
          )}

        </div>

      </main>

    </div>
  );
}

export default ReportIssue;