import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { useAuth } from "../hooks/useAuth";

function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { admin } = useAuth();

  const onLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-[#102a43]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[260px_1fr]">
        <aside className="bg-[#102a43] px-6 py-8 text-white md:min-h-screen">
          <Link to="/dashboard" className="text-2xl font-bold tracking-tight">
            Renew CMS
          </Link>
          <nav className="mt-10 flex flex-col gap-2 text-sm">
            <NavLink to="/dashboard" className="rounded-md px-3 py-2 hover:bg-white/15">
              Dashboard
            </NavLink>
            <NavLink to="/pages" className="rounded-md px-3 py-2 hover:bg-white/15">
              Pages
            </NavLink>
            <NavLink to="/pages/new" className="rounded-md px-3 py-2 hover:bg-white/15">
              Create Page
            </NavLink>
            <button onClick={onLogout} className="mt-6 rounded-md bg-[#f0b429] px-3 py-2 text-left font-semibold text-[#102a43]">
              Logout
            </button>
          </nav>
        </aside>

        <main className="p-4 md:p-8">
          <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
            <p className="text-sm text-[#486581]">Signed in as</p>
            <h1 className="text-2xl font-bold">{admin?.username || "Admin"}</h1>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
