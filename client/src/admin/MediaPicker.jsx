import { useEffect, useRef, useState } from "react";
import { adminListMedia, uploadMedia } from "../lib/api";

export default function MediaPicker({ title = "Choose an image", selectedId, onSelect, onClose }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  function load(search = query) {
    setLoading(true);
    adminListMedia({ q: search, limit: 120 })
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
      const media = await uploadMedia(file, { title: file.name, alt: "" });
      setItems((current) => [media, ...current]);
      onSelect(media);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div className="admin-modal" onClick={(event) => event.stopPropagation()}>
        <div className="admin-modal-head">
          <h2>{title}</h2>
          <button className="admin-btn admin-btn--sm" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="admin-modal-body">
          <div className="admin-row" style={{ marginBottom: 16 }}>
            <input
              className="admin-input"
              placeholder="Search media…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && load()}
              style={{ flex: 1, minWidth: 200 }}
            />
            <button className="admin-btn" type="button" onClick={() => load()}>
              Search
            </button>
            <label className="admin-btn admin-btn--primary">
              {busy ? "Uploading…" : "Upload new"}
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

          {error ? <div className="admin-error">{error}</div> : null}
          {loading ? <p className="admin-muted">Loading…</p> : null}

          {!loading && items.length === 0 ? (
            <p className="admin-muted">No media yet. Upload an image or PDF above.</p>
          ) : null}

          <div className="admin-media-grid">
            {items.map((media) => (
              <button
                key={media.id}
                type="button"
                className={`admin-media-card ${media.id === selectedId ? "is-selected" : ""}`}
                onClick={() => {
                  onSelect(media);
                  onClose();
                }}
                style={{ cursor: "pointer", textAlign: "left" }}
              >
                <div className="admin-media-thumb">
                  {media.kind === "pdf" ? (
                    <span>PDF</span>
                  ) : (
                    <img src={media.thumb_url || media.url} alt={media.alt || ""} loading="lazy" />
                  )}
                </div>
                <div className="admin-media-meta">{media.title || media.storage_key}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
