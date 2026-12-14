import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  adminCreateSection,
  adminDeleteSection,
  adminDuplicateSection,
  adminGetPage,
  adminReorderSections,
  adminUpdatePage,
} from "../lib/api";
import SectionEditor from "./SectionEditor";
import MediaPicker from "./MediaPicker";

const ADD_TYPES = [
  "richText",
  "hero",
  "banner",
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
  "founder",
  "cta",
  "donation",
  "contactInfo",
  "form",
  "detailHero",
  "detailIntro",
  "detailStats",
];

export default function PageEditor() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [addType, setAddType] = useState("richText");
  const [busy, setBusy] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [pageForm, setPageForm] = useState(null);
  const [picker, setPicker] = useState(null);
  const resolveRef = useRef(null);

  function load() {
    setLoading(true);
    adminGetPage({ id })
      .then((payload) => {
        setData(payload);
        setPageForm({
          name: payload.page.name,
          path: payload.page.path,
          nav_label: payload.page.nav_label || "",
          seo_title: payload.page.seo_title || "",
          seo_description: payload.page.seo_description || "",
          is_published: payload.page.is_published,
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function pickImage(currentId) {
    return new Promise((resolve) => {
      resolveRef.current = resolve;
      setPicker({ currentId });
    });
  }

  function closePicker(media) {
    if (resolveRef.current) resolveRef.current(media || null);
    resolveRef.current = null;
    setPicker(null);
  }

  async function addSection() {
    setBusy(true);
    try {
      const { section } = await adminCreateSection({
        page_id: data.page.id,
        type: addType,
        settings: {},
      });
      setOpenId(section.id);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteSection(section) {
    if (!window.confirm(`Delete the "${section.type}" section and all its items?`)) return;
    try {
      await adminDeleteSection(section.id);
      if (openId === section.id) setOpenId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function duplicateSection(section) {
    try {
      await adminDuplicateSection(section.id);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function onDrop(targetId) {
    if (!dragId || dragId === targetId) return;
    const current = data.sections.map((section) => section.id);
    const from = current.indexOf(dragId);
    const to = current.indexOf(targetId);
    if (from === -1 || to === -1) return;
    const next = [...current];
    next.splice(from, 1);
    next.splice(to, 0, dragId);
    setDragId(null);
    setData((prev) => ({
      ...prev,
      sections: next.map((sectionId) => prev.sections.find((section) => section.id === sectionId)),
    }));
    try {
      await adminReorderSections(next);
    } catch (err) {
      setError(err.message);
      load();
    }
  }

  async function savePageSettings(event) {
    event.preventDefault();
    setError("");
    try {
      await adminUpdatePage({ id: data.page.id, ...pageForm });
      load();
      setShowSettings(false);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading && !data) return <div className="admin-loading">Loading page…</div>;
  if (!data) return <div className="admin-error">{error || "Page not found"}</div>;

  return (
    <>
      <div className="admin-card">
        <div className="admin-section-head">
          <div>
            <h2 style={{ marginBottom: 4 }}>{data.page.name}</h2>
            <span className="admin-muted">
              <code>{data.page.path}</code> · {data.sections.length} sections
            </span>
          </div>
          <div className="admin-row">
            <a className="admin-btn admin-btn--sm" href={data.page.path} target="_blank" rel="noreferrer">
              View page ↗
            </a>
            <button
              className="admin-btn admin-btn--sm"
              type="button"
              onClick={() => setShowSettings((value) => !value)}
            >
              Page settings
            </button>
          </div>
        </div>

        {error ? <div className="admin-error">{error}</div> : null}

        {showSettings && pageForm ? (
          <form onSubmit={savePageSettings} style={{ borderTop: "1px solid #eef0f6", paddingTop: 16 }}>
            <div className="admin-two-col">
              <div className="admin-field">
                <label>Page name</label>
                <input
                  className="admin-input"
                  value={pageForm.name}
                  onChange={(event) => setPageForm({ ...pageForm, name: event.target.value })}
                />
              </div>
              <div className="admin-field">
                <label>Route path</label>
                <input
                  className="admin-input"
                  value={pageForm.path}
                  onChange={(event) => setPageForm({ ...pageForm, path: event.target.value })}
                />
              </div>
            </div>
            <div className="admin-two-col">
              <div className="admin-field">
                <label>Nav label</label>
                <input
                  className="admin-input"
                  value={pageForm.nav_label}
                  onChange={(event) => setPageForm({ ...pageForm, nav_label: event.target.value })}
                />
              </div>
              <div className="admin-field">
                <label>SEO title</label>
                <input
                  className="admin-input"
                  value={pageForm.seo_title}
                  onChange={(event) => setPageForm({ ...pageForm, seo_title: event.target.value })}
                />
              </div>
            </div>
            <div className="admin-field">
              <label>SEO description</label>
              <textarea
                className="admin-textarea"
                value={pageForm.seo_description}
                onChange={(event) => setPageForm({ ...pageForm, seo_description: event.target.value })}
              />
            </div>
            <label className="admin-row" style={{ fontSize: 13, marginBottom: 14, gap: 6 }}>
              <input
                type="checkbox"
                checked={pageForm.is_published}
                onChange={(event) => setPageForm({ ...pageForm, is_published: event.target.checked })}
              />
              Page is published
            </label>
            <button className="admin-btn admin-btn--primary" type="submit">
              Save page settings
            </button>
          </form>
        ) : null}
      </div>

      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Sections</h2>
          <div className="admin-row">
            <select className="admin-select" value={addType} onChange={(event) => setAddType(event.target.value)}>
              {ADD_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <button className="admin-btn admin-btn--primary" type="button" onClick={addSection} disabled={busy}>
              + Add section
            </button>
          </div>
        </div>

        <div className="admin-section-list">
          {data.sections.map((section) => (
            <div
              key={section.id}
              className={`admin-section ${dragId === section.id ? "is-dragging" : ""}`}
              draggable
              onDragStart={() => setDragId(section.id)}
              onDragEnd={() => setDragId(null)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => onDrop(section.id)}
            >
              <div className="admin-section-head-row">
                <span className="admin-drag" title="Drag to reorder">
                  ⋮⋮
                </span>
                <div className="admin-section-title">
                  <strong>{section.heading || section.type}</strong>
                  <span>{section.type}</span>
                </div>
                <span className={`admin-badge ${section.is_visible ? "admin-badge--ok" : "admin-badge--muted"}`}>
                  {section.is_visible ? "Visible" : "Hidden"}
                </span>
                <button
                  className="admin-btn admin-btn--sm"
                  type="button"
                  onClick={() => setOpenId(openId === section.id ? null : section.id)}
                >
                  {openId === section.id ? "Close" : "Edit"}
                </button>
                <button className="admin-btn admin-btn--sm" type="button" onClick={() => duplicateSection(section)}>
                  Duplicate
                </button>
                <button
                  className="admin-btn admin-btn--sm admin-btn--danger"
                  type="button"
                  onClick={() => deleteSection(section)}
                >
                  Delete
                </button>
              </div>

              {openId === section.id ? (
                <SectionEditor
                  key={`${section.id}-${section.updated_at}`}
                  section={section}
                  onSaved={load}
                  onPickImage={pickImage}
                />
              ) : null}
            </div>
          ))}
        </div>

        {data.sections.length === 0 ? (
          <p className="admin-muted">No sections yet. Add one above.</p>
        ) : null}
      </div>

      {picker ? (
        <MediaPicker
          selectedId={picker.currentId}
          onSelect={(media) => closePicker(media)}
          onClose={() => closePicker(null)}
        />
      ) : null}
    </>
  );
}
