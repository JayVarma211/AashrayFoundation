import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminBootstrap, adminListSubmissions } from "../lib/api";

export default function Dashboard() {
  const [state, setState] = useState({ loading: true, data: null, submissions: [], error: "" });

  useEffect(() => {
    let active = true;
    Promise.all([adminBootstrap(), adminListSubmissions({ limit: 5 })])
      .then(([boot, subs]) => {
        if (active) {
          setState({ loading: false, data: boot, submissions: subs.submissions || [], error: "" });
        }
      })
      .catch((error) => {
        if (active) setState({ loading: false, data: null, submissions: [], error: error.message });
      });
    return () => {
      active = false;
    };
  }, []);

  if (state.loading) return <div className="admin-loading">Loading dashboard…</div>;

  if (state.error) return <div className="admin-error">{state.error}</div>;

  const { counts, pages } = state.data;

  return (
    <>
      <div className="admin-grid" style={{ marginBottom: 24 }}>
        <div className="admin-stat">
          <strong>{counts.pages}</strong>
          <span>Pages</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.sections}</strong>
          <span>Sections</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.items}</strong>
          <span>Content items</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.media}</strong>
          <span>Media files</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.new_submissions}</strong>
          <span>New submissions</span>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Pages</h2>
          <span className="admin-muted">Click a page to edit its sections</span>
        </div>

        <div className="admin-list">
          {pages.map((page) => (
            <Link
              key={page.id}
              to={`/admin/pages/${page.id}`}
              className="admin-list-row"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="admin-list-row-main">
                <strong>{page.name}</strong>
                <code>{page.path}</code>
              </div>
              <span className="admin-badge admin-badge--muted">{page.section_count} sections</span>
              <span className={`admin-badge ${page.is_published ? "admin-badge--ok" : "admin-badge--warn"}`}>
                {page.is_published ? "Live" : "Hidden"}
              </span>
              <span className="admin-muted">Edit →</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Latest submissions</h2>
          <Link className="admin-btn admin-btn--sm" to="/admin/inbox">
            Open inbox
          </Link>
        </div>

        {state.submissions.length === 0 ? (
          <p className="admin-muted">No submissions yet.</p>
        ) : (
          <div className="admin-list">
            {state.submissions.map((item) => (
              <div className="admin-list-row" key={item.id}>
                <div className="admin-list-row-main">
                  <strong>{item.name || item.email || "Anonymous"}</strong>
                  <code>
                    {item.form_type} · {new Date(item.created_at).toLocaleString()}
                  </code>
                </div>
                <span className={`admin-badge ${item.status === "new" ? "admin-badge--warn" : "admin-badge--muted"}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
