import { useEffect, useState } from "react";
import {
  adminCreateItem,
  adminDeleteItem,
  adminDuplicateItem,
  adminPatchSection,
  adminReorderItems,
} from "../lib/api";
import ItemEditor from "./ItemEditor";

const SECTION_TYPES = [
  "banner",
  "hero",
  "stats",
  "projects",
  "missionVision",
  "involved",
  "stories",
  "testimonials",
  "partners",
  "celebrities",
  "gallery",
  "team",
  "documents",
  "cardsGrid",
  "richText",
  "founder",
  "cta",
  "donation",
  "contactInfo",
  "form",
  "detailHero",
  "detailIntro",
  "detailStats",
];

function summarize(item) {
  const data = item.data || {};
  return (
    data.title ||
    data.name ||
    data.label ||
    data.quote ||
    data.value ||
    data.description ||
    `Item ${item.id.slice(0, 6)}`
  );
}

export default function SectionEditor({ section, onSaved, onPickImage }) {
  const [form, setForm] = useState({
    type: section.type || "richText",
    eyebrow: section.eyebrow || "",
    heading: section.heading || "",
    subheading: section.subheading || "",
    body: section.body || "",
    image_alt: section.image_alt || "",
    is_visible: section.is_visible !== false,
  });
  const [imageId, setImageId] = useState(section.image_id || "");
  const [imageUrl, setImageUrl] = useState(section.image_url || "");
  const [mobileId, setMobileId] = useState(section.mobile_image_id || "");
  const [settingsText, setSettingsText] = useState(
    JSON.stringify(section.settings || {}, null, 2),
  );
  const [items, setItems] = useState(section.items || []);
  const [openItem, setOpenItem] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setItems(section.items || []);
  }, [section.items]);

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function chooseImage(target) {
    const media = await onPickImage(target === "main" ? imageId : mobileId);
    if (!media) return;
    if (target === "main") {
      setImageId(media.id);
      setImageUrl(media.url);
    } else {
      setMobileId(media.id);
    }
  }

  async function saveSection() {
    setError("");
    let settings;
    try {
      settings = JSON.parse(settingsText || "{}");
    } catch {
      setError("Settings is not valid JSON.");
      return;
    }
    setBusy(true);
    try {
      await adminPatchSection({
        id: section.id,
        ...form,
        image_id: imageId || null,
        mobile_image_id: mobileId || null,
        settings,
      });
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function addItem() {
    setBusy(true);
    try {
      const { item } = await adminCreateItem({ section_id: section.id, data: { title: "New item" } });
      setItems((current) => [...current, item]);
      setOpenItem(item.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeItem(item) {
    if (!window.confirm("Delete this item?")) return;
    try {
      await adminDeleteItem(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function duplicateItem(item) {
    try {
      const { item: copy } = await adminDuplicateItem(item.id);
      setItems((current) => [...current, copy]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function moveItem(index, direction) {
    const next = [...items];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    try {
      await adminReorderItems(next.map((item) => item.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-section-body">
      {error ? <div className="admin-error">{error}</div> : null}

      <div className="admin-two-col">
        <div className="admin-field">
          <label>Section type</label>
          <select
            className="admin-select"
            value={form.type}
            onChange={(event) => setField("type", event.target.value)}
          >
            {SECTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="admin-field">
          <label>Eyebrow</label>
          <input
            className="admin-input"
            value={form.eyebrow}
            onChange={(event) => setField("eyebrow", event.target.value)}
          />
        </div>
      </div>

      <div className="admin-field">
        <label>Heading</label>
        <input
          className="admin-input"
          value={form.heading}
          onChange={(event) => setField("heading", event.target.value)}
        />
      </div>

      <div className="admin-field">
        <label>Subheading</label>
        <textarea
          className="admin-textarea"
          style={{ minHeight: 60 }}
          value={form.subheading}
          onChange={(event) => setField("subheading", event.target.value)}
        />
      </div>

      <div className="admin-field">
        <label>Body text</label>
        <textarea
          className="admin-textarea"
          value={form.body}
          onChange={(event) => setField("body", event.target.value)}
        />
        <span className="admin-muted">Use a blank line to start a new paragraph.</span>
      </div>

      <div className="admin-two-col">
        <div className="admin-field">
          <label>Section image</label>
          <div className="admin-row">
            {imageUrl ? (
              <img src={imageUrl} alt="" style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 6 }} />
            ) : null}
            <button className="admin-btn admin-btn--sm" type="button" onClick={() => chooseImage("main")}>
              {imageId ? "Change" : "Choose image"}
            </button>
            {imageId ? (
              <button
                className="admin-btn admin-btn--sm admin-btn--danger"
                type="button"
                onClick={() => {
                  setImageId("");
                  setImageUrl("");
                }}
              >
                Remove
              </button>
            ) : null}
          </div>
        </div>

        <div className="admin-field">
          <label>Mobile image (optional)</label>
          <div className="admin-row">
            <button className="admin-btn admin-btn--sm" type="button" onClick={() => chooseImage("mobile")}>
              {mobileId ? "Change" : "Choose image"}
            </button>
            {mobileId ? (
              <button
                className="admin-btn admin-btn--sm admin-btn--danger"
                type="button"
                onClick={() => setMobileId("")}
              >
                Remove
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="admin-field">
        <label>Image alt text</label>
        <input
          className="admin-input"
          value={form.image_alt}
          onChange={(event) => setField("image_alt", event.target.value)}
        />
      </div>

      <div className="admin-field">
        <label style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Settings (JSON)</span>
          <button
            className="admin-btn admin-btn--ghost admin-btn--sm"
            type="button"
            onClick={() => {
              try {
                setSettingsText(JSON.stringify(JSON.parse(settingsText || "{}"), null, 2));
              } catch {
                setError("Settings is not valid JSON.");
              }
            }}
          >
            Format
          </button>
        </label>
        <textarea
          className="admin-textarea admin-textarea--code"
          value={settingsText}
          onChange={(event) => setSettingsText(event.target.value)}
          spellCheck={false}
        />
      </div>

      <label className="admin-row" style={{ fontSize: 13, marginBottom: 16, gap: 6 }}>
        <input
          type="checkbox"
          checked={form.is_visible}
          onChange={(event) => setField("is_visible", event.target.checked)}
        />
        Visible on the website
      </label>

      <div className="admin-row" style={{ marginBottom: 20 }}>
        <button className="admin-btn admin-btn--primary" type="button" onClick={saveSection} disabled={busy}>
          {busy ? "Saving…" : "Save section"}
        </button>
      </div>

      <div className="admin-section-head" style={{ marginTop: 24 }}>
        <h2>Items ({items.length})</h2>
        <button className="admin-btn admin-btn--sm" type="button" onClick={addItem} disabled={busy}>
          + Add item
        </button>
      </div>

      {items.length === 0 ? (
        <p className="admin-muted">This section has no items. Add one above.</p>
      ) : null}

      {items.map((item, index) => (
        <div key={item.id}>
          <div className="admin-item">
            {item.image_url ? (
              <img className="admin-item-thumb" src={item.image_thumb_url || item.image_url} alt="" />
            ) : (
              <div className="admin-item-thumb" />
            )}
            <div className="admin-item-main">
              <strong>{summarize(item)}</strong>
              <span>
                {item.is_visible === false ? "hidden · " : ""}
                {item.image_url ? "image" : "no image"}
              </span>
            </div>
            <button
              className="admin-btn admin-btn--sm"
              type="button"
              onClick={() => setOpenItem(openItem === item.id ? null : item.id)}
            >
              {openItem === item.id ? "Close" : "Edit"}
            </button>
            <button className="admin-btn admin-btn--sm" type="button" onClick={() => moveItem(index, -1)}>
              ↑
            </button>
            <button className="admin-btn admin-btn--sm" type="button" onClick={() => moveItem(index, 1)}>
              ↓
            </button>
            <button className="admin-btn admin-btn--sm" type="button" onClick={() => duplicateItem(item)}>
              Duplicate
            </button>
            <button
              className="admin-btn admin-btn--sm admin-btn--danger"
              type="button"
              onClick={() => removeItem(item)}
            >
              Delete
            </button>
          </div>

          {openItem === item.id ? (
            <ItemEditor
              item={item}
              onPickImage={onPickImage}
              onCancel={() => setOpenItem(null)}
              onSaved={() => {
                setOpenItem(null);
                onSaved();
              }}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}
