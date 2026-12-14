import { NavLink, useNavigate } from "react-router-dom";
import { adminLogout } from "../lib/api";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/media", label: "Media library" },
  { to: "/admin/settings", label: "Site settings" },
  { to: "/admin/inbox", label: "Form inbox" },
];

export default function AdminLayout({ user, onLogout, children }) {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await adminLogout();
    } catch {
      /* session may already be gone */
    }
    onLogout();
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246342/ashray/Ashray-Foundation-logo.png" alt="" />
          <span>Ashray CMS</span>
        </div>

        <nav className="admin-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-foot">
          <a href="/" target="_blank" rel="noreferrer">
            View website ↗
          </a>
          <span>{user.email}</span>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <h1>Content manager</h1>
          <div className="admin-topbar-user">
            <span>{user.name || user.email}</span>
            <button className="admin-btn admin-btn--sm" type="button" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </header>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
