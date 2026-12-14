import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminBootstrap, adminListSubmissions } from "../lib/api";

const MAIN_PATHS = ["/", "/about", "/programs", "/gallery", "/donate", "/volunteer", "/contact"];

export default function Dashboard() {
  const [state, setState] = useState({ loading: true, data: null, submissions: [], error: "" });

  useEffect(() => {
    let active = true;
    Promise.all([adminBootstrap(), adminListSubmissions({ limit: 4 })])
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

  if (state.loading) return <div className="admin-loading">Loading…</div>;
  if (state.error) return <div className="admin-error">{state.error}</div>;

  const { counts, pages } = state.data;
  const byPath = Object.fromEntries(pages.map((page) => [page.path, page]));
  const mainPages = MAIN_PATHS.map((path) => byPath[path]).filter(Boolean);
  const programPages = pages.filter((page) => page.path.startsWith("/programs/"));
  const otherPages = pages.filter(
    (page) => !MAIN_PATHS.includes(page.path) && !page.path.startsWith("/programs/"),
  );
  const galleryPage = byPath["/gallery"];

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>What would you like to edit?</h1>
          <p className="admin-muted">Choose a page, or manage the images and messages.</p>
        </div>
      </div>

      <div className="admin-quick-grid">
        <Link className="admin-quick-card" to="/admin/media">
          <span className="admin-quick-icon">▣</span>
          <strong>Images</strong>
          <span>{counts.media} photos in the library</span>
        </Link>
        <Link className="admin-quick-card" to="/admin/inbox">
          <span className="admin-quick-icon">✉</span>
          <strong>Messages</strong>
          <span>{counts.new_submissions} new</span>
        </Link>
        <Link className="admin-quick-card" to="/admin/settings">
          <span className="admin-quick-icon">⚙</span>
          <strong>Site settings</strong>
          <span>Name, contact, donations</span>
        </Link>
        {galleryPage ? (
          <Link className="admin-quick-card" to={`/admin/pages/${galleryPage.id}`}>
            <span className="admin-quick-icon">▤</span>
            <strong>Gallery photos</strong>
            <span>Upload and organise albums</span>
          </Link>
        ) : null}
      </div>

      <h2 className="admin-group-title">Main pages</h2>
      <div className="admin-page-grid">
        {mainPages.map((page) => (
          <Link key={page.id} to={`/admin/pages/${page.id}`} className="admin-page-card">
            <strong>{page.name}</strong>
            <span>{page.section_count} blocks</span>
            {page.is_published ? null : <em>Hidden</em>}
          </Link>
        ))}
      </div>

      {otherPages.length ? (
        <>
          <h2 className="admin-group-title">Other pages</h2>
          <div className="admin-page-grid">
            {otherPages.map((page) => (
              <Link key={page.id} to={`/admin/pages/${page.id}`} className="admin-page-card">
                <strong>{page.name}</strong>
                <span>{page.section_count} blocks</span>
                {page.is_published ? null : <em>Hidden</em>}
              </Link>
            ))}
          </div>
        </>
      ) : null}

      <details className="admin-programs">
        <summary>
          <strong>Program pages</strong>
          <span>{programPages.length} pages</span>
        </summary>
        <div className="admin-page-grid" style={{ marginTop: 12 }}>
          {programPages.map((page) => (
            <Link key={page.id} to={`/admin/pages/${page.id}`} className="admin-page-card">
              <strong>{page.name}</strong>
              <span>{page.section_count} blocks</span>
              {page.is_published ? null : <em>Hidden</em>}
            </Link>
          ))}
        </div>
      </details>

      <div className="admin-card" style={{ marginTop: 22 }}>
        <div className="admin-section-head">
          <h2>Latest messages</h2>
          <Link className="admin-btn admin-btn--sm" to="/admin/inbox">
            Open inbox
          </Link>
        </div>

        {state.submissions.length === 0 ? (
          <p className="admin-muted">No messages yet.</p>
        ) : (
          <div className="admin-list">
            {state.submissions.map((item) => (
              <div className="admin-list-row" key={item.id}>
                <div className="admin-list-row-main">
                  <strong>{item.name || item.email || "Anonymous"}</strong>
                  <code>{new Date(item.created_at).toLocaleString()}</code>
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
