import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Navbar() {
  const { user, token } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="w-full bg-slate-900 text-white p-3 sticky top-0 z-20 shadow-md">
      <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-3">
        <div className="text-xl font-bold text-cyan-300">
          <Link to="/products">Ecommerce Safi</Link>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-cyan-300" : "text-slate-200"
            }
            to="/products"
          >
            Products
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-cyan-300" : "text-slate-200"
            }
            to="/cart"
          >
            Cart ({items.reduce((s, i) => s + i.quantity, 0)})
          </NavLink>
        </div>
        <div className="flex items-center gap-2">
          {token ? (
            <>
              <span className="text-slate-100 text-sm">
                Hi, {user?.username || "Customer"}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-md bg-cyan-500 px-3 py-1 text-xs font-semibold text-slate-900 hover:bg-cyan-400"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              className="rounded-md bg-cyan-500 px-3 py-1 text-xs font-semibold text-slate-900 hover:bg-cyan-400"
              to="/login"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
