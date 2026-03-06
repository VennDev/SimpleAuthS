import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const token = localStorage.getItem("access_token");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("/api/v1/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // ignore
    }
    localStorage.removeItem("access_token");
    navigate("/");
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a onClick={() => navigate("/")}>Homepage</a>
              </li>
              {token && (
                <li>
                  <a onClick={() => navigate("/profile")}>Profile</a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="navbar-center">
          <a className="btn btn-ghost text-xl" onClick={() => navigate("/")}>
            SimpleAuthS
          </a>
        </div>
        <div className="navbar-end gap-2">
          {token ? (
            <>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => navigate("/profile")}
              >
                Profile
              </button>
              <button className="btn btn-error btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate("/authentication")}
            >
              Login
            </button>
          )}
        </div>
      </div>
    </>
  );
}
