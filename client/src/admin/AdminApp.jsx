import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { adminMe } from "../lib/api";
import AdminLogin from "./AdminLogin";
import AdminLayout from "./AdminLayout";
import Dashboard from "./Dashboard";
import PageEditor from "./PageEditor";
import MediaLibrary from "./MediaLibrary";
import Settings from "./Settings";
import Inbox from "./Inbox";
import "./admin.css";

export default function AdminApp() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    let active = true;
    adminMe()
      .then((data) => active && setUser(data.user))
      .catch(() => active && setUser(null));
    return () => {
      active = false;
    };
  }, []);

  if (user === undefined) {
    return <div className="admin-loading">Loading admin…</div>;
  }

  if (!user) {
    return <AdminLogin onLogin={setUser} />;
  }

  return (
    <AdminLayout user={user} onLogout={() => setUser(null)}>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="pages/:id" element={<PageEditor />} />
        <Route path="media" element={<MediaLibrary />} />
        <Route path="settings" element={<Settings />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  );
}
