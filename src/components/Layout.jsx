import { Link, Outlet, useLocation } from "react-router";
import { logout } from "../api";

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="container py-4">
      <div className="col-lg-10 mx-auto">
        <header className="d-flex align-items-center justify-content-between mb-4">
          <Link
            to="/"
            className="d-flex align-items-center gap-2 text-dark text-decoration-none"
          >
            <img src="/logo.png" width="44" alt="" />
            <strong className="fs-4">Лесная тропа</strong>
          </Link>
          {pathname !== "/" && (
            <button className="btn btn-outline-secondary" onClick={logout}>
              Выйти
            </button>
          )}
        </header>
        <main className="text-break">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
