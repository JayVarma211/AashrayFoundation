import { useEffect, useState } from "react";
import { adminGetSettings, adminSaveSettings } from "../lib/api";
import MediaPicker from "./MediaPicker";
import { getPath, setPath } from "./blocks";

const ORDER = ["org", "socials", "donation", "seo", "footer", "nav"];

const LABELS = {
  org: "Organisation details",
  socials: "Social links",
  donation: "Donation settings",
  seo: "Search & sharing",
  footer: "Footer",
  nav: "Menu navigation",
};

const SCHEMAS = {
  org: [
    { path: "name", label: "Organisation name" },
    { path: "shortName", label: "Short name" },
    { path: "tagline", label: "Tagline" },
    { path: "founder", label: "Founder" },
    { path: "email", label: "Email address" },
    { path: "phone", label: "Phone number" },
    { path: "address", label: "Address", type: "textarea" },
    { path: "bank.accountName", label: "Bank account name" },
    { path: "bank.bank", label: "Bank" },
    { path: "bank.accountNumber", label: "Account number" },
    { path: "bank.ifsc", label: "IFSC code" },
  ],
  socials: [
    { path: "facebook", label: "Facebook page" },
    { path: "instagram", label: "Instagram profile" },
    { path: "youtube", label: "YouTube channel" },
  ],
  donation: [
    { path: "upiId", label: "UPI ID" },
    { path: "qrImage", label: "QR code image", type: "image" },
    { path: "presets", label: "Amount choices", type: "numberList" },
    { path: "note", label: "Short note under the amount" },
  ],
  seo: [
    { path: "defaultTitle", label: "Default page title" },
    { path: "defaultDescription", label: "Default description", type: "textarea" },
    { path: "ogImage", label: "Social sharing image", type: "image" },
  ],
  footer: [
    { path: "about", label: "Footer text", type: "textarea" },
    { path: "regNumber", label: "Registration line" },
    { path: "copyright", label: "Copyright line" },
  ],
};

function LinkRow({ link, onChange, onRemove, showRemove }) {
  return (
    <div className="admin-link-row">
      <input
        className="admin-input"
        placeholder="Label"
        value={link.label || ""}
        onChange={(event) => onChange({ ...link, label: event.target.value })}
      />
      <input
        className="admin-input"
        placeholder="/page-address"
        value={link.path || ""}
        onChange={(event) => onChange({ ...link, path: event.target.value })}
      />
      {showRemove ? (
        <button className="admin-btn admin-btn--sm admin-btn--danger" type="button" onClick={onRemove}>
          Remove
        </button>
      ) : null}
    </div>
  );
}

function NavEditor({ links, onChange }) {
  const list = Array.isArray(links) ? links : [];

  function update(index, next) {
    onChange(list.map((link, i) => (i === index ? next : link)));
  }

  return (
    <div className="admin-repeater">
      {list.map((link, index) => (
        <div className="admin-repeater-row" key={index}>
          <LinkRow
            link={link}
            showRemove
            onChange={(next) => update(index, next)}
            onRemove={() => onChange(list.filter((_, i) => i !== index))}
          />

          {Array.isArray(link.children) && link.children.length ? (
            <div className="admin-link-children">
              {link.children.map((child, childIndex) => (
                <LinkRow
                  key={childIndex}
                  link={child}
                  showRemove
                  onChange={(next) =>
                    update(index, {
                      ...link,
                      children: link.children.map((entry, i) => (i === childIndex ? next : entry)),
                    })
                  }
                  onRemove={() =>
                    update(index, {
                      ...link,
                      children: link.children.filter((_, i) => i !== childIndex),
                    })
                  }
                />
              ))}
            </div>
          ) : null}

          <button
            className="admin-btn admin-btn--ghost admin-btn--sm"
            type="button"
            onClick={() =>
              update(index, {
                ...link,
                children: [...(link.children || []), { label: "", path: "" }],
              })
            }
          >
            + Add dropdown link
          </button>
        </div>
      ))}
      <button
        className="admin-btn admin-btn--sm"
        type="button"
        onClick={() => onChange([...list, { label: "", path: "" }])}
      >
        + Add menu link
      </button>
    </div>
  );
}

function ColumnsEditor({ columns, onChange }) {
  const list = Array.isArray(columns) ? columns : [];

  function update(index, next) {
    onChange(list.map((column, i) => (i === index ? next : column)));
  }

  return (
    <div className="admin-repeater">
      {list.map((column, index) => (
        <div className="admin-repeater-row" key={index}>
          <div className="admin-field">
            <label>Column title</label>
            <input
              className="admin-input"
              value={column.title || ""}
              onChange={(event) => update(index, { ...column, title: event.target.value })}
            />
          </div>

          {(column.links || []).map((link, linkIndex) => (
            <LinkRow
              key={linkIndex}
              link={link}
              showRemove
              onChange={(next) =>
                update(index, {
                  ...column,
                  links: column.links.map((entry, i) => (i === linkIndex ? next : entry)),
                })
              }
              onRemove={() =>
                update(index, {
                  ...column,
                  links: column.links.filter((_, i) => i !== linkIndex),
                })
              }
            />
          ))}

          <div className="admin-row">
            <button
              className="admin-btn admin-btn--ghost admin-btn--sm"
              type="button"
              onClick={() =>
                update(index, {
                  ...column,
                  links: [...(column.links || []), { label: "", path: "" }],
                })
              }
            >
              + Add link
            </button>
            <button
              className="admin-btn admin-btn--ghost admin-btn--sm admin-btn--danger"
              type="button"
              onClick={() => onChange(list.filter((_, i) => i !== index))}
            >
              Remove column
            </button>
          </div>
        </div>
      ))}
      <button
        className="admin-btn admin-btn--sm"
        type="button"
        onClick={() => onChange([...list, { title: "New column", links: [] }])}
      >
        + Add footer column
      </button>
    </div>
  );
}

export default function Settings() {
  const [items, setItems] = useState([]);
  const [values, setValues] = useState({});
  const [advanced, setAdvanced] = useState({});
  const [jsonText, setJsonText] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedKey, setSavedKey] = useState("");
  const [picker, setPicker] = useState(null);

  useEffect(() => {
    adminGetSettings()
      .then((data) => {
        const list = data.settings || [];
        setItems(list);
        setValues(Object.fromEntries(list.map((item) => [item.key, item.value])));
        setJsonText(
          Object.fromEntries(list.map((item) => [item.key, JSON.stringify(item.value, null, 2)])),
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function update(key, path, value) {
    setValues((current) => ({
      ...current,
      [key]: path ? setPath(current[key] || {}, path, value) : value,
    }));
  }

  async function save(key) {
    setError("");
    setSavedKey("");
    let value = values[key];

    if (advanced[key]) {
      try {
        value = JSON.parse(jsonText[key]);
      } catch {
        setError(`${LABELS[key] || key}: the advanced JSON is not valid.`);
        return;
      }
    }

    const item = items.find((entry) => entry.key === key);
    try {
      await adminSaveSettings([{ key, value, is_public: item?.is_public }]);
      setValues((current) => ({ ...current, [key]: value }));
      setJsonText((current) => ({ ...current, [key]: JSON.stringify(value, null, 2) }));
      setSavedKey(key);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="admin-loading">Loading settings…</div>;

  return (
    <>
      {error ? <div className="admin-error">{error}</div> : null}
      {savedKey ? <div className="admin-success">Saved {LABELS[savedKey] || savedKey}.</div> : null}

      {ORDER.map((key) => {
        const item = items.find((entry) => entry.key === key);
        if (!item) return null;
        const schema = SCHEMAS[key] || [];

        return (
          <div className="admin-card" key={key}>
            <div className="admin-section-head">
              <div>
                <h2>{LABELS[key]}</h2>
                <span className="admin-muted">{item.is_public ? "Visible on the website" : "Private"}</span>
              </div>
              <button className="admin-btn admin-btn--primary" type="button" onClick={() => save(key)}>
                Save
              </button>
            </div>

            {advanced[key] ? (
              <div className="admin-field">
                <label>Advanced settings (JSON)</label>
                <textarea
                  className="admin-textarea admin-textarea--code"
                  value={jsonText[key] || ""}
                  onChange={(event) => setJsonText({ ...jsonText, [key]: event.target.value })}
                  spellCheck={false}
                />
              </div>
            ) : (
              <>
                {key === "nav" ? (
                  <NavEditor links={values.nav} onChange={(next) => update("nav", "", next)} />
                ) : null}

                {schema.map((field) => {
                  const value = getPath(values[key], field.path) ?? "";

                  if (field.type === "image") {
                    return (
                      <div className="admin-field" key={field.path}>
                        <label>{field.label}</label>
                        <div className="admin-row">
                          {value ? <img className="admin-photo-preview" src={value} alt="" /> : null}
                          <input
                            className="admin-input"
                            value={value}
                            onChange={(event) => update(key, field.path, event.target.value)}
                          />
                          <button
                            className="admin-btn admin-btn--sm"
                            type="button"
                            onClick={() => setPicker({ key, path: field.path, value })}
                          >
                            Choose
                          </button>
                        </div>
                      </div>
                    );
                  }

                  if (field.type === "numberList") {
                    return (
                      <div className="admin-field" key={field.path}>
                        <label>{field.label} (comma separated)</label>
                        <input
                          className="admin-input"
                          value={Array.isArray(value) ? value.join(", ") : value}
                          onChange={(event) =>
                            update(
                              key,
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
                      {field.type === "textarea" ? (
                        <textarea
                          className="admin-textarea"
                          value={value}
                          onChange={(event) => update(key, field.path, event.target.value)}
                        />
                      ) : (
                        <input
                          className="admin-input"
                          type={field.type === "number" ? "number" : "text"}
                          value={value}
                          onChange={(event) =>
                            update(
                              key,
                              field.path,
                              field.type === "number" ? Number(event.target.value) : event.target.value,
                            )
                          }
                        />
                      )}
                    </div>
                  );
                })}

                {key === "footer" ? (
                  <div className="admin-field">
                    <label>Footer columns</label>
                    <ColumnsEditor
                      columns={getPath(values.footer, "columns")}
                      onChange={(next) => update("footer", "columns", next)}
                    />
                  </div>
                ) : null}
              </>
            )}

            <button
              className="admin-btn admin-btn--sm"
              type="button"
              style={{ marginTop: 14 }}
              onClick={() => {
                if (!advanced[key]) {
                  setJsonText({ ...jsonText, [key]: JSON.stringify(values[key], null, 2) });
                }
                setAdvanced({ ...advanced, [key]: !advanced[key] });
              }}
            >
              {advanced[key] ? "Back to the simple form" : "Advanced (JSON)"}
            </button>
          </div>
        );
      })}

      {picker ? (
        <MediaPicker
          selectedId={null}
          onSelect={(media) => {
            update(picker.key, picker.path, media.url);
            setPicker(null);
          }}
          onClose={() => setPicker(null)}
        />
      ) : null}
    </>
  );
}
