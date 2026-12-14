import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./QrCode.css";

/**
 * A QR code that opens a full-screen viewer when clicked.
 *
 * `className` styles the trigger (size/padding per location). The viewer is
 * portalled to the body so it is never trapped by a page's stacking context.
 */
export default function QrCode({
  src,
  alt = "Donation QR code",
  caption = "Scan with any UPI app to donate",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const trigger = triggerRef.current;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "Tab") {
        // The close control is the only focusable element in the dialog.
        event.preventDefault();
        closeRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={`qr-trigger ${className}`.trim()}
        onClick={() => setOpen(true)}
        aria-label="View donation QR code full screen"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <img src={src} alt={alt} loading="lazy" />
      </button>

      {open &&
        createPortal(
          <div
            className="qr-lightbox"
            onClick={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <button
              type="button"
              ref={closeRef}
              className="qr-lightbox-close"
              onClick={() => setOpen(false)}
              aria-label="Close QR code"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div
              className="qr-lightbox-panel"
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={alt}
            >
              <div className="qr-lightbox-image">
                <img src={src} alt={alt} />
              </div>
              <p className="qr-lightbox-caption">{caption}</p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
