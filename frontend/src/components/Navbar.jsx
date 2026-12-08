import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-6 py-3">
      <Link to="/" className="rounded-full border border-gray-300 px-4 py-1 text-sm font-medium">
        Skillroute
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/courses" className="text-sm text-gray-600 hover:text-black">
          Courses
        </Link>
        {token ? (
          <>
            {role === "admin" ? (
              <Link to="/admin" className="text-sm text-gray-600 hover:text-black">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/roadmap" className="text-sm text-gray-600 hover:text-black">
                  Roadmap
                </Link>
                <Link to="/purchases" className="text-sm text-gray-600 hover:text-black">
                  My Courses
                </Link>
              </>
            )}
            <Link
              to="/profile"
              className="rounded-full border border-gray-300 px-4 py-1 text-sm"
            >
              Profile
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-full border border-gray-300 px-4 py-1 text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/signin"
            className="rounded-full border border-gray-300 px-4 py-1 text-sm"
          >
            Create account
          </Link>
        )}
      </div>
    </nav>
  );
}
