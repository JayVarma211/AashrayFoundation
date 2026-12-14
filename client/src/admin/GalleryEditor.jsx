import { useEffect, useRef, useState } from "react";
import {
  adminCreateItem,
  adminDeleteItem,
  adminPatchItem,
  adminReorderItems,
  uploadMedia,
} from "../lib/api";
import MediaPicker from "./MediaPicker";

function captionFromFile(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Easy photo manager for gallery blocks: upload several photos at once,
 * edit captions, reorder and remove.
 */
export default function GalleryEditor({ section, onSaved }) {
  const [items, setItems] = useState(section.items || []);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");
  const [picker, setPicker] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    setItems(section.items || []);
  }, [section.items]);

  async function addMedia(media, title) {
    const { item } = await adminCreateItem({
      section_id: section.id,
      data: { title: title || media.title || "" },
      image_id: media.id,
    });
    setItems((current) => [...current, item]);
    return item;
  }

  async function handleFiles(event) {
    const files = [...(event.target.files || [])];
    if (!files.length) return;

    setError("");
    setProgress({ done: 0, total: files.length });

    for (const [index, file] of files.entries()) {
      try {
        const media = await uploadMedia(file, { title: file.name });
        await addMedia(media, captionFromFile(file.name));
      } catch (err) {
        setError(`${file.name}: ${err.message}`);
      }
      setProgress({ done: index + 1, total: files.length });
    }

    setProgress(null);
    if (fileRef.current) fileRef.current.value = "";
    onSaved?.();
  }

  async function saveCaption(item, value) {
    if ((item.data?.title || "") === value) return;
    try {
      await adminPatchItem({
        id: item.id,
        data: { ...(item.data || {}), title: value },
      });
      setItems((current) =>
        current.map((entry) =>
          entry.id === item.id ? { ...entry, data: { ...(entry.data || {}), title: value } } : entry,
        ),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(item) {
    if (!window.confirm("Remove this photo from the gallery?")) return;
    try {
      await adminDeleteItem(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function move(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    try {
      await adminReorderItems(next.map((entry) => entry.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-gallery-editor">
      <div className="admin-section-head" style={{ marginTop: 26 }}>
        <div>
          <h2>Photos ({items.length})</h2>
          <span className="admin-muted">
            These photos appear in “{section.heading || "this album"}” on the website.
          </span>
        </div>
        <div className="admin-row">
          <button className="admin-btn" type="button" onClick={() => setPicker(true)}>
            Choose existing
          </button>
          <label className="admin-btn admin-btn--primary">
            {progress ? `Uploading ${progress.done}/${progress.total}…` : "Upload photos"}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleFiles}
              disabled={Boolean(progress)}
            />
          </label>
        </div>
      </div>

      {error ? <div className="admin-error">{error}</div> : null}

      {items.length === 0 ? (
        <p className="admin-muted">
          No photos in this album yet. Click <strong>Upload photos</strong> to add some.
        </p>
      ) : null}

      <div className="admin-gallery-grid">
        {items.map((item, index) => (
          <div className="admin-gallery-card" key={item.id}>
            <div className="admin-gallery-photo">
              {item.image_thumb_url || item.image_url ? (
                <img src={item.image_thumb_url || item.image_url} alt={item.data?.title || ""} />
              ) : (
                <span>No photo</span>
              )}
            </div>
            <input
              className="admin-input"
              placeholder="Caption"
              defaultValue={item.data?.title || ""}
              onBlur={(event) => saveCaption(item, event.target.value)}
            />
            <div className="admin-row" style={{ gap: 4 }}>
              <button className="admin-btn admin-btn--sm" type="button" onClick={() => move(index, -1)}>
                ↑
              </button>
              <button className="admin-btn admin-btn--sm" type="button" onClick={() => move(index, 1)}>
                ↓
              </button>
              <button
                className="admin-btn admin-btn--sm admin-btn--danger"
                type="button"
                onClick={() => remove(item)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {picker ? (
        <MediaPicker
          title="Add an existing photo"
          onSelect={async (media) => {
            try {
              await addMedia(media);
            } catch (err) {
              setError(err.message);
            }
          }}
          onClose={() => setPicker(false)}
        />
      ) : null}
    </div>
  );
}
