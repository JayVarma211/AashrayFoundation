import { useEffect, useRef, useState } from "react";
import {
  adminCreateItem,
  adminDeleteMedia,
  adminListGalleries,
  adminListMedia,
  adminPatchMedia,
  replaceMediaFile,
  uploadMedia,
} from "../lib/api";

export default function MediaLibrary() {
  const [items, setItems] = useState([]);
  const [galleries, setGalleries] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(null);
  const [galleryFor, setGalleryFor] = useState(null);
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
    adminListGalleries()
      .then((data) => setGalleries(data.galleries || []))
      .catch(() => setGalleries([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function addToGallery(media, album) {
    try {
      await adminCreateItem({
        section_id: album.id,
        data: { title: media.title || "" },
        image_id: media.id,
      });
      setGalleries((current) =>
        current.map((entry) =>
          entry.id === album.id ? { ...entry, item_count: entry.item_count + 1 } : entry,
        ),
      );
      setGalleryFor(null);
      setNotice(`Added to “${album.heading || album.page_name}”.`);
      setTimeout(() => setNotice(""), 4000);
    } catch (err) {
      setError(err.message);
    }
  }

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

  async function replaceImage(file) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const media = await replaceMediaFile(editing.id, file);
      setItems((current) => current.map((item) => (item.id === media.id ? media : item)));
      setEditing(media);
      setNotice("Image replaced everywhere it is used.");
      setTimeout(() => setNotice(""), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteEditing() {
    if (!window.confirm("Delete this image? It will be removed from the website too.")) return;
    try {
      await adminDeleteMedia(editing.id);
      setItems((current) => current.filter((item) => item.id !== editing.id));
      setEditing(null);
      setNotice("Image deleted.");
      setTimeout(() => setNotice(""), 4000);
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
        {notice ? <div className="admin-success">{notice}</div> : null}
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Upload a photo, then click <strong>Gallery</strong> to place it in an album.
        </p>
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
                {media.kind !== "pdf" ? (
                  <button
                    className="admin-btn admin-btn--sm"
                    type="button"
                    onClick={() => setGalleryFor(media)}
                  >
                    Gallery
                  </button>
                ) : null}
                <button
                  className="admin-btn admin-btn--sm"
                  type="button"
                  onClick={() => setEditing(media)}
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {galleryFor ? (
        <div className="admin-modal-backdrop" onClick={() => setGalleryFor(null)}>
          <div
            className="admin-modal"
            style={{ width: 560 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-head">
              <h2>Add this photo to a gallery</h2>
              <button className="admin-btn admin-btn--sm" type="button" onClick={() => setGalleryFor(null)}>
                Close
              </button>
            </div>
            <div className="admin-modal-body">
              {galleries.length === 0 ? (
                <p className="admin-muted">No gallery albums found. Create one from a page first.</p>
              ) : null}
              {galleries.map((album) => (
                <button
                  key={album.id}
                  className="admin-gallery-target"
                  type="button"
                  onClick={() => addToGallery(galleryFor, album)}
                >
                  <strong>{album.heading || "Gallery"}</strong>
                  <span>
                    {album.page_name} · {album.item_count} photo{album.item_count === 1 ? "" : "s"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {editing ? (
        <div className="admin-modal-backdrop" onClick={() => setEditing(null)}>
          <form
            className="admin-modal"
            style={{ width: 560 }}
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
              <div className="admin-media-preview">
                {editing.kind === "pdf" ? (
                  <span>PDF document</span>
                ) : (
                  <img src={editing.url} alt={editing.alt || ""} />
                )}
              </div>

              <div className="admin-row" style={{ marginBottom: 14 }}>
                <label className="admin-btn admin-btn--primary admin-btn--sm">
                  {busy ? "Uploading…" : "Replace image"}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    disabled={busy}
                    onChange={(event) => {
                      replaceImage(event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                </label>
                <span className="admin-muted">
                  Upload a new file to use instead of this image. Pages that use it update automatically.
                </span>
              </div>

              <div className="admin-field">
                <label>Title</label>
                <input
                  className="admin-input"
                  value={editing.title || ""}
                  onChange={(event) => setEditing({ ...editing, title: event.target.value })}
                />
              </div>
              <div className="admin-field">
                <label>Alt text (for accessibility)</label>
                <input
                  className="admin-input"
                  value={editing.alt || ""}
                  onChange={(event) => setEditing({ ...editing, alt: event.target.value })}
                />
              </div>

              <div className="admin-muted" style={{ marginBottom: 16 }}>
                {editing.width && editing.height ? `${editing.width} × ${editing.height}px · ` : ""}
                {editing.size_bytes ? `${(editing.size_bytes / 1024).toFixed(0)} KB · ` : ""}
                {editing.mime}
              </div>

              <div className="admin-row">
                <button className="admin-btn admin-btn--primary" type="submit" disabled={busy}>
                  Save details
                </button>
                <button
                  className="admin-btn admin-btn--danger"
                  type="button"
                  onClick={deleteEditing}
                  disabled={busy}
                >
                  Delete image
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
