import { useState } from "react";
import { adminPatchItem } from "../lib/api";
import { ITEM_HAS_IMAGE, itemFieldsFor } from "./blocks";

export default function ItemEditor({ item, sectionType, onSaved, onCancel, onPickImage }) {
  const [data, setData] = useState(item.data || {});
  const [imageId, setImageId] = useState(item.image_id || "");
  const [imageUrl, setImageUrl] = useState(item.image_url || "");
  const [visible, setVisible] = useState(item.is_visible !== false);
  const [advanced, setAdvanced] = useState(false);
  const [jsonText, setJsonText] = useState(JSON.stringify(item.data || {}, null, 2));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const fields = itemFieldsFor(sectionType, data);
  const hasImage = ITEM_HAS_IMAGE.has(sectionType);

  function update(key, value) {
    setData((current) => ({ ...current, [key]: value }));
  }

  async function chooseImage() {
    const media = await onPickImage(imageId);
    if (!media) return;
    setImageId(media.id);
    setImageUrl(media.url);
  }

  async function save() {
    setError("");
    let payload = data;

    if (advanced) {
      try {
        payload = JSON.parse(jsonText);
      } catch {
        setError("That is not valid JSON.");
        return;
      }
    }

    setBusy(true);
    try {
      await adminPatchItem({
        id: item.id,
        data: payload,
        image_id: imageId || null,
        is_visible: visible,
      });
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-item-form">
      {error ? <div className="admin-error">{error}</div> : null}

      {advanced ? (
        <>
          <div className="admin-field">
            <label>Advanced — item data (JSON)</label>
            <textarea
              className="admin-textarea admin-textarea--code"
              value={jsonText}
              onChange={(event) => setJsonText(event.target.value)}
              spellCheck={false}
            />
          </div>
          <button className="admin-btn admin-btn--sm" type="button" onClick={() => setAdvanced(false)}>
            Back to the simple form
          </button>
        </>
      ) : (
        <>
          {fields.map((field) => {
            const value = data[field.key] ?? "";
            return (
              <div
                className={`admin-field ${field.type === "textarea" ? "" : ""}`}
                key={field.key}
              >
                <label htmlFor={`item-${field.key}`}>{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`item-${field.key}`}
                    className="admin-textarea"
                    value={value}
                    placeholder={field.placeholder}
                    onChange={(event) => update(field.key, event.target.value)}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`item-${field.key}`}
                    className="admin-select"
                    value={value}
                    onChange={(event) => update(field.key, event.target.value)}
                  >
                    {(field.options || []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`item-${field.key}`}
                    className="admin-input"
                    value={value}
                    placeholder={field.placeholder}
                    onChange={(event) => update(field.key, event.target.value)}
                  />
                )}
              </div>
            );
          })}

          <button
            className="admin-btn admin-btn--ghost admin-btn--sm"
            type="button"
            onClick={() => {
              setJsonText(JSON.stringify(data, null, 2));
              setAdvanced(true);
            }}
          >
            Advanced (JSON)
          </button>
        </>
      )}

      {hasImage ? (
        <div className="admin-field">
          <label>Photo</label>
          <div className="admin-row">
            {imageUrl ? <img className="admin-photo-preview" src={imageUrl} alt="" /> : null}
            <button className="admin-btn admin-btn--sm" type="button" onClick={chooseImage}>
              {imageId ? "Change photo" : "Choose photo"}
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
      ) : null}

      <label className="admin-row admin-check">
        <input
          type="checkbox"
          checked={visible}
          onChange={(event) => setVisible(event.target.checked)}
        />
        Show this on the website
      </label>

      <div className="admin-row">
        <button className="admin-btn admin-btn--primary" type="button" onClick={save} disabled={busy}>
          {busy ? "Saving…" : "Save"}
        </button>
        <button className="admin-btn" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
