// Main App Component with Routing

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth.jsx";

// Components
import PrivateRoute from "./components/common/PrivateRoute";
import RoleRoute from "./components/common/RoleRoute";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Archives from "./pages/Archives";
import NewArchive from "./pages/NewArchive";
import ArchiveDetail from "./pages/ArchiveDetail";
import Classifications from "./pages/Classifications";
import Users from "./pages/Users";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/archives"
            element={
              <PrivateRoute>
                <Archives />
              </PrivateRoute>
            }
          />

          <Route
            path="/archives/new"
            element={
              <PrivateRoute>
                <NewArchive />
              </PrivateRoute>
            }
          />

          <Route
            path="/archives/:id"
            element={
              <PrivateRoute>
                <ArchiveDetail />
              </PrivateRoute>
            }
          />

          <Route
            path="/classifications"
            element={
              <PrivateRoute>
                <Classifications />
              </PrivateRoute>
            }
          />

          {/* Admin Only Routes */}
          <Route
            path="/users"
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <Users />
              </RoleRoute>
            }
          />

          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* 404 - Redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
