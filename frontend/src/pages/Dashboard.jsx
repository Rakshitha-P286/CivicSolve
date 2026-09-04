import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}

      <nav className="flex items-center justify-between bg-white px-8 py-4 shadow">

        <h1 className="text-2xl font-bold text-blue-600">
          CivicSolve 🚀
        </h1>

        <div className="flex items-center gap-4">

          <span className="hidden text-sm text-slate-500 md:block">
            {user?.email}
          </span>

          <button
            onClick={logout}
            className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            Logout
          </button>

        </div>

      </nav>

      {/* MAIN */}

      <main className="mx-auto max-w-6xl px-6 py-10">

        <div>

          <h2 className="text-3xl font-bold">
            Welcome, {user?.name}! 👋
          </h2>

          <p className="mt-2 text-slate-500">
            Role:{" "}
            <span className="font-semibold capitalize">
              {user?.role}
            </span>
          </p>

        </div>

        {/* QUICK ACTIONS */}

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {/* REPORT */}

          <button
            onClick={() =>
              navigate("/report-issue")
            }
            className="rounded-2xl bg-white p-6 text-left shadow transition hover:-translate-y-1 hover:shadow-xl"
          >

            <div className="text-4xl">
              📝
            </div>

            <h3 className="mt-4 text-xl font-bold">
              Report Issue
            </h3>

            <p className="mt-2 text-slate-500">
              Report a road, water, electricity,
              waste or other civic problem.
            </p>

            <span className="mt-5 inline-block font-semibold text-blue-600">
              Report now →
            </span>

          </button>
<button
  onClick={() => navigate("/assign-issue")}
  className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white"
>
  🎓 Assign Issues
</button>
          {/* MY ISSUES */}

          <button
            onClick={() =>
              navigate("/my-issues")
            }
            className="rounded-2xl bg-white p-6 text-left shadow transition hover:-translate-y-1 hover:shadow-xl"
          >

            <div className="text-4xl">
              📋
            </div>

            <h3 className="mt-4 text-xl font-bold">
              My Issues
            </h3>

            <p className="mt-2 text-slate-500">
              Track the civic issues you have
              reported and monitor their status.
            </p>

            <span className="mt-5 inline-block font-semibold text-blue-600">
              View issues →
            </span>

          </button>

          {/* CHALLENGES */}

          <div className="rounded-2xl bg-white p-6 shadow">

            <div className="text-4xl">
              💡
            </div>

            <h3 className="mt-4 text-xl font-bold">
              Challenges
            </h3>

            <p className="mt-2 text-slate-500">
              Discover real-world problems and
              collaborate on solutions.
            </p>

            <span className="mt-5 inline-block font-semibold text-slate-400">
              Coming soon
            </span>

          </div>

        </div>

        {/* PLATFORM FLOW */}

        <div className="mt-10 rounded-2xl bg-white p-8 shadow">

          <h3 className="text-2xl font-bold">
            How CivicSolve Works
          </h3>

          <div className="mt-8 grid gap-6 md:grid-cols-5">

            <div className="text-center">
              <div className="text-3xl">📝</div>
              <p className="mt-2 font-semibold">
                Report
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl">🔍</div>
              <p className="mt-2 font-semibold">
                Review
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl">👥</div>
              <p className="mt-2 font-semibold">
                Assign
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl">🛠️</div>
              <p className="mt-2 font-semibold">
                Solve
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl">✅</div>
              <p className="mt-2 font-semibold">
                Resolve
              </p>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;