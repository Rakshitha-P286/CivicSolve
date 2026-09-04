import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AssignIssue() {
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const colleges = [
    "RV College of Engineering",
    "BMS College of Engineering",
    "PES University",
    "Dayananda Sagar College of Engineering",
    "NMIT",
    "Bangalore Institute of Technology",
  ];

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await API.get("/issues/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("ASSIGN DASHBOARD ISSUES:", response.data);

      setIssues(response.data.issues || []);

    } catch (error) {
      console.error(
        "ERROR:",
        error.response?.data || error
      );

    } finally {
      setLoading(false);
    }
  };


  const assignCollege = async (issueId, college) => {
    if (!college) return;

    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/issues/${issueId}/assign`,
        {
          college,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Issue assigned to college!");

      fetchIssues();

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to assign issue"
      );
    }
  };


  return (
    <div className="min-h-screen bg-slate-50">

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


      <main className="mx-auto max-w-6xl px-6 py-10">

        <h2 className="text-3xl font-bold">
          🎓 Assign Issues to Colleges
        </h2>

        <p className="mt-2 text-slate-500">
          Match reported civic issues with suitable colleges.
        </p>


        {loading && (
          <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">
            Loading reported issues...
          </div>
        )}


        {!loading && issues.length === 0 && (
          <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">

            <h3 className="text-xl font-bold">
              No reported issues
            </h3>

            <p className="mt-2 text-slate-500">
              Issues reported by citizens will appear here.
            </p>

          </div>
        )}


        {!loading && issues.length > 0 && (

          <div className="mt-8 space-y-6">

            {issues.map((issue) => (

              <div
                key={issue._id}
                className="rounded-2xl bg-white p-6 shadow"
              >

                <div className="grid gap-6 md:grid-cols-2">

                  {/* ISSUE */}

                  <div>

                    <h3 className="text-2xl font-bold">
                      {issue.title}
                    </h3>

                    <p className="mt-3 text-slate-600">
                      {issue.description}
                    </p>

                    <div className="mt-4 space-y-2 text-sm">

                      <p>
                        <b>Category:</b>{" "}
                        {issue.category}
                      </p>

                      <p>
                        <b>Location:</b>{" "}
                        {issue.location}
                      </p>

                      <p>
                        <b>Status:</b>{" "}
                        {issue.status}
                      </p>

                      {issue.assignedCollege && (
                        <p className="font-semibold text-blue-600">
                          🎓 Assigned to:{" "}
                          {issue.assignedCollege}
                        </p>
                      )}

                    </div>

                  </div>


                  {/* COLLEGE MATCH */}

                  <div className="flex flex-col justify-center">

                    <label className="mb-2 font-semibold">
                      Match with College
                    </label>

                    <select
                      value={issue.assignedCollege || ""}
                      onChange={(e) =>
                        assignCollege(
                          issue._id,
                          e.target.value
                        )
                      }
                      className="rounded-lg border p-3"
                    >

                      <option value="">
                        -- Select College --
                      </option>

                      {colleges.map((college) => (
                        <option
                          key={college}
                          value={college}
                        >
                          {college}
                        </option>
                      ))}

                    </select>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </main>

    </div>
  );
}

export default AssignIssue;
