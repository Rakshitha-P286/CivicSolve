import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyIssues from "./pages/MyIssues";
import ReportIssue from "./pages/ReportIssue";
import AssignIssue from "./pages/AssignIssue";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/report-issue"
          element={<ReportIssue />}
        />

        <Route
          path="/my-issues"
          element={<MyIssues />}
        />
        <Route
  path="/assign-issue"
  element={<AssignIssue />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;