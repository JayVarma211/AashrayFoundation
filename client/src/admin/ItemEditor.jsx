import { useState } from "react";
import { adminPatchItem } from "../lib/api";

const LONG_KEYS = new Set(["description", "body", "quote", "message", "bio", "content", "subheading", "text"]);

export default function ItemEditor({ item, onSaved, onCancel, onPickImage }) {
  const [data, setData] = useState(item.data || {});
  const [imageId, setImageId] = useState(item.image_id || "");
  const [imageUrl, setImageUrl] = useState(item.image_url || "");
  const [mobileId, setMobileId] = useState(item.mobile_image_id || "");
  const [visible, setVisible] = useState(item.is_visible !== false);
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonText, setJsonText] = useState(JSON.stringify(item.data || {}, null, 2));
  const [newKey, setNewKey] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function updateField(key, value) {
    setData((current) => ({ ...current, [key]: value }));
  }

  function removeField(key) {
    setData((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function addField() {
    const key = newKey.trim();
    if (!key) return;
    if (!(key in data)) updateField(key, "");
    setNewKey("");
  }

  async function chooseImage(target = "main") {
    const media = await onPickImage(target === "main" ? imageId : mobileId);
    if (!media) return;
    if (target === "main") {
      setImageId(media.id);
      setImageUrl(media.url);
    } else {
      setMobileId(media.id);
    }
  }

  async function save() {
    setError("");
    let payloadData = data;
    if (jsonMode) {
      try {
        payloadData = JSON.parse(jsonText);
      } catch {
        setError("Item JSON is not valid.");
        return;
      }
    }
    setBusy(true);
    try {
      await adminPatchItem({
        id: item.id,
        data: payloadData,
        image_id: imageId || null,
        mobile_image_id: mobileId || null,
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

      <div className="admin-row" style={{ marginBottom: 14 }}>
        <button
          className={`admin-btn admin-btn--sm ${jsonMode ? "" : "admin-btn--primary"}`}
          type="button"
          onClick={() => setJsonMode(false)}
        >
          Fields
        </button>
        <button
          className={`admin-btn admin-btn--sm ${jsonMode ? "admin-btn--primary" : ""}`}
          type="button"
          onClick={() => {
            setJsonText(JSON.stringify(data, null, 2));
            setJsonMode(true);
          }}
        >
          JSON
        </button>
        <label className="admin-row" style={{ marginLeft: "auto", fontSize: 13, gap: 6 }}>
          <input
            type="checkbox"
            checked={visible}
            onChange={(event) => setVisible(event.target.checked)}
          />
          Visible
        </label>
      </div>

      {jsonMode ? (
        <textarea
          className="admin-textarea admin-textarea--code"
          value={jsonText}
          onChange={(event) => setJsonText(event.target.value)}
          spellCheck={false}
        />
      ) : (
        <>
          {Object.entries(data).map(([key, value]) => {
            const isLong = LONG_KEYS.has(key) || (typeof value === "string" && value.length > 90);
            return (
              <div className="admin-field" key={key}>
                <label style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{key}</span>
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost admin-btn--sm"
                    onClick={() => removeField(key)}
                  >
                    Remove
                  </button>
                </label>
                {isLong ? (
                  <textarea
                    className="admin-textarea"
                    value={typeof value === "string" ? value : JSON.stringify(value, null, 2)}
                    onChange={(event) => updateField(key, event.target.value)}
                  />
                ) : (
                  <input
                    className="admin-input"
                    value={typeof value === "string" ? value : JSON.stringify(value)}
                    onChange={(event) => updateField(key, event.target.value)}
                  />
                )}
              </div>
            );
          })}

          <div className="admin-row" style={{ marginBottom: 16 }}>
            <input
              className="admin-input"
              placeholder="New field name (e.g. title)"
              value={newKey}
              onChange={(event) => setNewKey(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addField();
                }
              }}
              style={{ maxWidth: 260 }}
            />
            <button className="admin-btn admin-btn--sm" type="button" onClick={addField}>
              Add field
            </button>
          </div>
        </>
      )}

      <div className="admin-two-col">
        <div className="admin-field">
          <label>Image</label>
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

      <div className="admin-row">
        <button className="admin-btn admin-btn--primary" type="button" onClick={save} disabled={busy}>
          {busy ? "Saving…" : "Save item"}
        </button>
        <button className="admin-btn" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
