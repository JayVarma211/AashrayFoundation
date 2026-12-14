import { useEffect, useState } from "react";
import {
  adminCreateItem,
  adminDeleteItem,
  adminDuplicateItem,
  adminPatchSection,
  adminReorderItems,
} from "../lib/api";
import {
  ITEM_DEFAULTS,
  ITEM_HAS_IMAGE,
  SECTION_FIELDS,
  SECTION_HAS_IMAGE,
  SECTION_HINT,
  SECTION_LABEL,
  SECTION_SETTINGS,
  getPath,
  itemFieldsFor,
  itemSummary,
  setPath,
} from "./blocks";
import ItemEditor from "./ItemEditor";
import GalleryEditor from "./GalleryEditor";

const FIELD_LABELS = {
  eyebrow: "Small label above the heading",
  heading: "Heading",
  subheading: "Short description",
  body: "Text",
};

const FIELD_HINTS = {
  eyebrow: "Optional. A short line displayed above the heading.",
  subheading: "One or two sentences shown under the heading.",
  body: "Leave a blank line to start a new paragraph.",
};

function CardsEditor({ cards, onChange }) {
  const list = Array.isArray(cards) ? cards : [];

  function update(index, key, value) {
    const next = list.map((card, i) => (i === index ? { ...card, [key]: value } : card));
    onChange(next);
  }

  function remove(index) {
    onChange(list.filter((_, i) => i !== index));
  }

  return (
    <div className="admin-repeater">
      {list.map((card, index) => (
        <div className="admin-repeater-row" key={index}>
          <div className="admin-two-col">
            <div className="admin-field">
              <label>Card title</label>
              <input
                className="admin-input"
                value={card.title || ""}
                onChange={(event) => update(index, "title", event.target.value)}
              />
            </div>
            <div className="admin-field">
              <label>Icon name (optional)</label>
              <input
                className="admin-input"
                value={card.icon || ""}
                onChange={(event) => update(index, "icon", event.target.value)}
              />
            </div>
          </div>
          <div className="admin-field">
            <label>Card text</label>
            <textarea
              className="admin-textarea"
              value={card.body || ""}
              onChange={(event) => update(index, "body", event.target.value)}
            />
          </div>
          <button
            className="admin-btn admin-btn--sm admin-btn--danger"
            type="button"
            onClick={() => remove(index)}
          >
            Remove card
          </button>
        </div>
      ))}
      <button
        className="admin-btn admin-btn--sm"
        type="button"
        onClick={() => onChange([...list, { title: "New card", body: "", icon: "" }])}
      >
        + Add card
      </button>
    </div>
  );
}

export default function SectionEditor({ section, pagePath, onSaved, onPickImage }) {
  const type = section.type;
  const isHome = pagePath === "/";

  const standardKeys = (SECTION_FIELDS[type] || []).filter(
    (key) => !(type === "hero" && key === "heading" && isHome),
  );

  const settingFields = (SECTION_SETTINGS[type] || []).filter((field) => {
    if (type === "hero" && !isHome && field.path.startsWith("heading")) return false;
    return true;
  });

  const hasImage = SECTION_HAS_IMAGE.has(type);
  const hasItems = itemFieldsFor(type, section.items?.[0]?.data || {}).length > 0 &&
    !["hero", "banner", "richText", "cta", "founder", "donation", "contactInfo", "form", "detailHero", "detailIntro"].includes(type);

  const [values, setValues] = useState({
    eyebrow: section.eyebrow || "",
    heading: section.heading || "",
    subheading: section.subheading || "",
    body: section.body || "",
    is_visible: section.is_visible !== false,
  });
  const [settings, setSettings] = useState(section.settings || {});
  const [imageId, setImageId] = useState(section.image_id || "");
  const [imageUrl, setImageUrl] = useState(section.image_url || "");
  const [mobileId, setMobileId] = useState(section.mobile_image_id || "");
  const [items, setItems] = useState(section.items || []);
  const [openItem, setOpenItem] = useState(null);
  const [advanced, setAdvanced] = useState(false);
  const [typeValue, setTypeValue] = useState(type);
  const [settingsJson, setSettingsJson] = useState(JSON.stringify(section.settings || {}, null, 2));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setItems(section.items || []);
  }, [section.items]);

  function set(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function updateSetting(path, value) {
    setSettings((current) => setPath(current, path, value));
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

  async function save() {
    setError("");
    let finalSettings = settings;
    let finalType = typeValue;

    if (advanced) {
      try {
        finalSettings = JSON.parse(settingsJson || "{}");
      } catch {
        setError("The advanced settings are not valid JSON.");
        return;
      }
    }

    setBusy(true);
    try {
      await adminPatchSection({
        id: section.id,
        type: finalType,
        eyebrow: values.eyebrow,
        heading: values.heading,
        subheading: values.subheading,
        body: values.body,
        is_visible: values.is_visible,
        image_id: imageId || null,
        mobile_image_id: mobileId || null,
        settings: finalSettings,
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
      const { item } = await adminCreateItem({
        section_id: section.id,
        data: ITEM_DEFAULTS[type] || { title: "New item" },
      });
      setItems((current) => [...current, item]);
      setOpenItem(item.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeItem(item) {
    if (!window.confirm("Remove this item?")) return;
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
      await adminReorderItems(next.map((entry) => entry.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-section-body">
      <p className="admin-hint">{SECTION_HINT(type)}</p>
      {error ? <div className="admin-error">{error}</div> : null}

      {standardKeys.map((key) => (
        <div className="admin-field" key={key}>
          <label htmlFor={`section-${key}`}>{FIELD_LABELS[key] || key}</label>
          {key === "body" || key === "subheading" ? (
            <textarea
              id={`section-${key}`}
              className="admin-textarea"
              value={values[key]}
              onChange={(event) => set(key, event.target.value)}
            />
          ) : (
            <input
              id={`section-${key}`}
              className="admin-input"
              value={values[key]}
              onChange={(event) => set(key, event.target.value)}
            />
          )}
          {FIELD_HINTS[key] ? <span className="admin-muted">{FIELD_HINTS[key]}</span> : null}
        </div>
      ))}

      {settingFields.map((field) => {
        const value = getPath(settings, field.path);

        if (field.type === "cards") {
          return (
            <div className="admin-field" key={field.path}>
              <label>Feature cards</label>
              <CardsEditor cards={value} onChange={(next) => updateSetting(field.path, next)} />
            </div>
          );
        }

        if (field.type === "checkboxes") {
          const selected = Array.isArray(value) ? value : [];
          return (
            <div className="admin-field" key={field.path}>
              <label>{field.label}</label>
              <div className="admin-checkbox-grid">
                {field.options.map((option) => (
                  <label key={option} className="admin-check">
                    <input
                      type="checkbox"
                      checked={selected.includes(option)}
                      onChange={(event) => {
                        const next = event.target.checked
                          ? [...selected, option]
                          : selected.filter((entry) => entry !== option);
                        updateSetting(field.path, next);
                      }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          );
        }

        if (field.type === "select") {
          return (
            <div className="admin-field" key={field.path}>
              <label>{field.label}</label>
              <select
                className="admin-select"
                value={value || ""}
                onChange={(event) => updateSetting(field.path, event.target.value)}
              >
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        if (field.type === "list") {
          const text = Array.isArray(value) ? value.join(", ") : value || "";
          return (
            <div className="admin-field" key={field.path}>
              <label>{field.label}</label>
              <input
                className="admin-input"
                value={text}
                onChange={(event) =>
                  updateSetting(
                    field.path,
                    event.target.value
                      .split(",")
                      .map((entry) => Number(entry.trim()))
                      .filter((entry) => Number.isFinite(entry) && entry > 0),
                  )
                }
              />
            </div>
          );
        }

        return (
          <div className="admin-field" key={field.path}>
            <label>{field.label}</label>
            <input
              className="admin-input"
              type={field.type === "number" ? "number" : "text"}
              value={value ?? ""}
              onChange={(event) =>
                updateSetting(
                  field.path,
                  field.type === "number" ? Number(event.target.value) : event.target.value,
                )
              }
            />
          </div>
        );
      })}

      {hasImage ? (
        <div className="admin-two-col">
          <div className="admin-field">
            <label>{type === "banner" ? "Banner photo" : "Photo"}</label>
            <div className="admin-row">
              {imageUrl ? <img className="admin-photo-preview" src={imageUrl} alt="" /> : null}
              <button className="admin-btn admin-btn--sm" type="button" onClick={() => chooseImage("main")}>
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

          {type === "banner" ? (
            <div className="admin-field">
              <label>Mobile photo (optional)</label>
              <div className="admin-row">
                <button className="admin-btn admin-btn--sm" type="button" onClick={() => chooseImage("mobile")}>
                  {mobileId ? "Change photo" : "Choose photo"}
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
          ) : null}
        </div>
      ) : null}

      <label className="admin-row admin-check" style={{ marginBottom: 18 }}>
        <input
          type="checkbox"
          checked={values.is_visible}
          onChange={(event) => set("is_visible", event.target.checked)}
        />
        Show this block on the website
      </label>

      <div className="admin-row" style={{ marginBottom: 22 }}>
        <button className="admin-btn admin-btn--primary" type="button" onClick={save} disabled={busy}>
          {busy ? "Saving…" : "Save changes"}
        </button>
        <button
          className="admin-btn admin-btn--sm"
          type="button"
          onClick={() => setAdvanced((value) => !value)}
        >
          {advanced ? "Hide advanced" : "Advanced"}
        </button>
      </div>

      {advanced ? (
        <div className="admin-advanced">
          <div className="admin-field">
            <label>Block type</label>
            <select
              className="admin-select"
              value={typeValue}
              onChange={(event) => setTypeValue(event.target.value)}
            >
              {Object.keys(SECTION_FIELDS).map((option) => (
                <option key={option} value={option}>
                  {SECTION_LABEL(option)}
                </option>
              ))}
            </select>
            <span className="admin-muted">Only change this if you know the layout needs a different block.</span>
          </div>
          <div className="admin-field">
            <label>Advanced settings (JSON)</label>
            <textarea
              className="admin-textarea admin-textarea--code"
              value={settingsJson}
              onChange={(event) => setSettingsJson(event.target.value)}
              spellCheck={false}
            />
          </div>
        </div>
      ) : null}

      {type === "gallery" ? (
        <GalleryEditor section={section} onSaved={onSaved} />
      ) : hasItems ? (
        <>
          <div className="admin-section-head" style={{ marginTop: 26 }}>
            <h2>Items ({items.length})</h2>
            <button className="admin-btn admin-btn--sm" type="button" onClick={addItem} disabled={busy}>
              + Add item
            </button>
          </div>

          {items.length === 0 ? <p className="admin-muted">Nothing here yet.</p> : null}

          {items.map((item, index) => (
            <div key={item.id}>
              <div className="admin-item">
                {ITEM_HAS_IMAGE.has(type) && item.image_url ? (
                  <img className="admin-item-thumb" src={item.image_thumb_url || item.image_url} alt="" />
                ) : null}
                <div className="admin-item-main">
                  <strong>{itemSummary(item, type)}</strong>
                  <span>{item.is_visible === false ? "Hidden · " : ""}{index + 1}</span>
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
                  Copy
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
                  sectionType={type}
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
        </>
      ) : null}
    </div>
  );
}
