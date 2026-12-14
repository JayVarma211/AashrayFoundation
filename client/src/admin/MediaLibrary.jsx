import { useEffect, useRef, useState } from "react";
import {
  adminDeleteMedia,
  adminListMedia,
  adminPatchMedia,
  uploadMedia,
} from "../lib/api";

export default function MediaLibrary() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const fileRef = useRef(null);

  function load(search = query) {
    setLoading(true);
    adminListMedia({ q: search, limit: 200 })
      .then((data) => setItems(data.media || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const media = await uploadMedia(file, { title: file.name });
      setItems((current) => [media, ...current]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleDelete(media) {
    if (!window.confirm(`Delete "${media.title || media.storage_key}"?`)) return;
    try {
      await adminDeleteMedia(media.id);
      setItems((current) => current.filter((item) => item.id !== media.id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveDetails(event) {
    event.preventDefault();
    try {
      const { media } = await adminPatchMedia(editing);
      setItems((current) => current.map((item) => (item.id === media.id ? media : item)));
      setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Media library</h2>
          <div className="admin-row">
            <input
              className="admin-input"
              placeholder="Search…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && load()}
            />
            <button className="admin-btn" type="button" onClick={() => load()}>
              Search
            </button>
            <label className="admin-btn admin-btn--primary">
              {busy ? "Uploading…" : "Upload"}
              <input
                ref={fileRef}
                type="file"
                accept="image/*,application/pdf"
                hidden
                onChange={handleUpload}
                disabled={busy}
              />
            </label>
          </div>
        </div>

        {error ? <div className="admin-error">{error}</div> : null}
        {loading ? <p className="admin-muted">Loading…</p> : null}
        {!loading && items.length === 0 ? <p className="admin-muted">No media yet.</p> : null}

        <div className="admin-media-grid">
          {items.map((media) => (
            <div className="admin-media-card" key={media.id}>
              <div className="admin-media-thumb">
                {media.kind === "pdf" ? (
                  <span>PDF</span>
                ) : (
                  <img src={media.thumb_url || media.url} alt={media.alt || ""} loading="lazy" />
                )}
              </div>
              <div className="admin-media-meta" title={media.title || media.storage_key}>
                {media.title || media.storage_key}
              </div>
              <div className="admin-row" style={{ padding: "0 10px 10px", gap: 6 }}>
                <button
                  className="admin-btn admin-btn--sm"
                  type="button"
                  onClick={() => setEditing(media)}
                >
                  Details
                </button>
                <button
                  className="admin-btn admin-btn--sm admin-btn--danger"
                  type="button"
                  onClick={() => handleDelete(media)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing ? (
        <div className="admin-modal-backdrop" onClick={() => setEditing(null)}>
          <form
            className="admin-modal"
            style={{ width: 480 }}
            onClick={(event) => event.stopPropagation()}
            onSubmit={saveDetails}
          >
            <div className="admin-modal-head">
              <h2>Media details</h2>
              <button className="admin-btn admin-btn--sm" type="button" onClick={() => setEditing(null)}>
                Close
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="admin-field">
                <label>Title</label>
                <input
                  className="admin-input"
                  value={editing.title || ""}
                  onChange={(event) => setEditing({ ...editing, title: event.target.value })}
                />
              </div>
              <div className="admin-field">
                <label>Alt text</label>
                <input
                  className="admin-input"
                  value={editing.alt || ""}
                  onChange={(event) => setEditing({ ...editing, alt: event.target.value })}
                />
              </div>
              <button className="admin-btn admin-btn--primary" type="submit">
                Save
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
