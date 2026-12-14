import { useEffect, useState } from "react";
import { adminListSubmissions, adminUpdateSubmission } from "../lib/api";

const STATUSES = ["new", "read", "replied", "archived"];

export default function Inbox() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState({ type: "", status: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function load(next = filter) {
    setLoading(true);
    adminListSubmissions({ type: next.type, status: next.status, limit: 100 })
      .then((data) => setItems(data.submissions || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function setStatus(id, status) {
    try {
      await adminUpdateSubmission(id, status);
      setItems((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Form submissions</h2>
          <div className="admin-row">
            <select
              className="admin-select"
              value={filter.type}
              onChange={(event) => {
                const next = { ...filter, type: event.target.value };
                setFilter(next);
                load(next);
              }}
            >
              <option value="">All forms</option>
              <option value="contact">Contact</option>
              <option value="volunteer">Volunteer</option>
              <option value="partner">Partner</option>
              <option value="newsletter">Newsletter</option>
            </select>
            <select
              className="admin-select"
              value={filter.status}
              onChange={(event) => {
                const next = { ...filter, status: event.target.value };
                setFilter(next);
                load(next);
              }}
            >
              <option value="">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <button className="admin-btn" type="button" onClick={() => load()}>
              Refresh
            </button>
          </div>
        </div>

        {error ? <div className="admin-error">{error}</div> : null}
        {loading ? <p className="admin-muted">Loading…</p> : null}
        {!loading && items.length === 0 ? <p className="admin-muted">No submissions.</p> : null}

        {items.map((item) => (
          <article className="admin-inbox-item" key={item.id}>
            <div className="admin-inbox-head">
              <span className={`admin-badge ${item.status === "new" ? "admin-badge--warn" : "admin-badge--muted"}`}>
                {item.form_type}
              </span>
              <strong>{item.name || item.email || "Anonymous"}</strong>
              {item.email ? <span className="admin-muted">{item.email}</span> : null}
              {item.phone ? <span className="admin-muted">{item.phone}</span> : null}
              <span className="admin-muted" style={{ marginLeft: "auto" }}>
                {new Date(item.created_at).toLocaleString()}
              </span>
            </div>

            {item.subject ? <div className="admin-muted">Subject: {item.subject}</div> : null}
            {item.message ? <p className="admin-inbox-msg">{item.message}</p> : null}

            {item.payload && Object.keys(item.payload).length > 2 ? (
              <details>
                <summary className="admin-muted" style={{ cursor: "pointer" }}>
                  All fields
                </summary>
                <pre className="admin-textarea admin-textarea--code" style={{ marginTop: 8 }}>
                  {JSON.stringify(item.payload, null, 2)}
                </pre>
              </details>
            ) : null}

            <div className="admin-row" style={{ marginTop: 12 }}>
              <select
                className="admin-select"
                style={{ width: 160 }}
                value={item.status}
                onChange={(event) => setStatus(item.id, event.target.value)}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {item.email ? (
                <a className="admin-btn admin-btn--sm" href={`mailto:${item.email}`}>
                  Reply by email
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
