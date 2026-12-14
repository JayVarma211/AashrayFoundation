import { useEffect, useState } from "react";
import { adminGetSettings, adminSaveSettings } from "../lib/api";

const LABELS = {
  org: "Organisation details (name, contact, bank)",
  nav: "Navigation links",
  socials: "Social links",
  donation: "Donation settings (UPI, QR, presets)",
  seo: "Default SEO",
};

export default function Settings() {
  const [items, setItems] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedKey, setSavedKey] = useState("");

  useEffect(() => {
    adminGetSettings()
      .then((data) => {
        const list = data.settings || [];
        setItems(list);
        setDrafts(
          Object.fromEntries(list.map((item) => [item.key, JSON.stringify(item.value, null, 2)])),
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function save(item) {
    setError("");
    setSavedKey("");
    let value;
    try {
      value = JSON.parse(drafts[item.key]);
    } catch {
      setError(`${item.key}: that is not valid JSON.`);
      return;
    }
    try {
      await adminSaveSettings([{ key: item.key, value, is_public: item.is_public }]);
      setItems((current) => current.map((row) => (row.key === item.key ? { ...row, value } : row)));
      setSavedKey(item.key);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="admin-loading">Loading settings…</div>;

  return (
    <>
      {error ? <div className="admin-error">{error}</div> : null}
      {savedKey ? <div className="admin-success">Saved {savedKey}.</div> : null}

      {items.map((item) => (
        <div className="admin-card" key={item.key}>
          <div className="admin-section-head">
            <div>
              <h2>{LABELS[item.key] || item.key}</h2>
              <span className="admin-muted">
                <code>{item.key}</code> · {item.is_public ? "public" : "private"}
              </span>
            </div>
            <button className="admin-btn admin-btn--primary" type="button" onClick={() => save(item)}>
              Save
            </button>
          </div>

          <textarea
            className="admin-textarea admin-textarea--code"
            value={drafts[item.key] ?? ""}
            onChange={(event) =>
              setDrafts((current) => ({ ...current, [item.key]: event.target.value }))
            }
            spellCheck={false}
          />
        </div>
      ))}
    </>
  );
}
