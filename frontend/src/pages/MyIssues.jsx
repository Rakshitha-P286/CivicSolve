import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function MyIssues() {
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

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

      const response = await API.get(
        "/issues/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "MY ISSUES:",
        response.data
      );

      setIssues(
        response.data.issues || []
      );

    } catch (error) {
      console.error(
        "FETCH ISSUES ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
          "Unable to load your issues"
      );

    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Resolved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "In Progress") {
      return "bg-blue-100 text-blue-700";
    }

    if (status === "Rejected") {
      return "bg-red-100 text-red-700";
    }

    if (status === "Under Review") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-slate-100 text-slate-700";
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

      <main className="mx-auto max-w-6xl px-6 py-10">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-bold">
              My Issues
            </h2>

            <p className="mt-2 text-slate-500">
              Track the civic issues you have reported.
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/report-issue")
            }
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Report Issue
          </button>

        </div>

        {/* LOADING */}

        {loading && (
          <div className="mt-10 text-center text-slate-500">
            Loading your issues...
          </div>
        )}

        {/* ERROR */}

        {message && (
          <div className="mt-8 rounded-lg bg-red-100 p-4 text-center text-red-700">
            {message}
          </div>
        )}

        {/* EMPTY */}

        {!loading &&
          !message &&
          issues.length === 0 && (

            <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow">

              <h3 className="text-xl font-bold">
                No issues reported yet
              </h3>

              <p className="mt-2 text-slate-500">
                Report your first civic issue
                and track its progress here.
              </p>

              <button
                onClick={() =>
                  navigate("/report-issue")
                }
                className="mt-5 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
              >
                Report an Issue
              </button>

            </div>
          )}

        {/* ISSUES */}

        {!loading &&
          issues.length > 0 && (

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              {issues.map((issue) => (

                <div
                  key={issue._id}
                  className="rounded-2xl bg-white p-6 shadow"
                >

                  <div className="flex items-start justify-between gap-4">

                    <h3 className="text-xl font-bold">
                      {issue.title}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(
                        issue.status
                      )}`}
                    >
                      {issue.status}
                    </span>

                  </div>

                  <p className="mt-3 text-slate-600">
                    {issue.description}
                  </p>

                  <div className="mt-5 space-y-2 text-sm text-slate-500">

                    <p>
                      <strong>
                        Category:
                      </strong>{" "}
                      {issue.category}
                    </p>

                    <p>
                      <strong>
                        Location:
                      </strong>{" "}
                      {issue.location}
                    </p>

                    <p>
                      <strong>
                        Reported:
                      </strong>{" "}
                      {new Date(
                        issue.createdAt
                      ).toLocaleDateString()}
                    </p>

                  </div>

                </div>

              ))}

            </div>
          )}

      </main>

    </div>
  );
}

export default MyIssues;