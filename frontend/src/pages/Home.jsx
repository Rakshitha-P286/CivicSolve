import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

      <div className="text-center max-w-2xl">

        <h1 className="text-6xl font-bold text-blue-600">
          CivicSolve 🚀
        </h1>

        <p className="mt-6 text-xl text-slate-600">
          Solve problems. Build solutions. Improve your community.
        </p>

        <p className="mt-3 text-slate-500">
          A platform where citizens, students, faculty and industry
          experts come together to solve real-world problems.
        </p>

        <div className="mt-8 flex justify-center gap-4">

          <button
            onClick={() => navigate("/register")}
            className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Get Started
          </button>

          <button
            onClick={() => navigate("/login")}
            className="rounded-lg border border-blue-600 px-8 py-3 font-semibold text-blue-600 hover:bg-blue-50"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;