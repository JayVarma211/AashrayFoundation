import "./Partners.css";

const defaultLogos = [
  { id: 3, src: "/images/partnerslogos/q23.jpg" },
  { id: 4, src: "/images/partnerslogos/q24.jpg" },
  { id: 5, src: "/images/partnerslogos/q25.jpg" },
  { id: 6, src: "/images/partnerslogos/q26.jpg" },
  { id: 7, src: "/images/partnerslogos/q27.jpg" },
  { id: 8, src: "/images/partnerslogos/q28.jpg" },
  { id: 9, src: "/images/partnerslogos/q29.jpg" },
  { id: 10, src: "/images/partnerslogos/q30.jpg" },
  { id: 11, src: "/images/partnerslogos/q31.jpg" },
  { id: 12, src: "/images/partnerslogos/q32.jpg" },
  { id: 13, src: "/images/partnerslogos/q33.jpg" },
  { id: 14, src: "/images/partnerslogos/q34.jpg" },
  { id: 15, src: "/images/partnerslogos/q35.jpg" },
];

export default function Partners({
  logos,
  heading = "Our Partners",
  subheading = "Trusted by organizations that believe in our mission.",
}) {
  const items = Array.isArray(logos) && logos.length
    ? logos.map((src, index) => ({ id: index + 1, src }))
    : defaultLogos;

  return (
    <section className="partners-section">
      <div className="container">
        <h2>{heading}</h2>
        <p className="partners-subtitle">{subheading}</p>
      </div>

      <div className="partners-track-wrapper">
        <div className="partners-track">
          <div className="partners-track-inner">
            {items.map((logo) => (
              <div key={logo.id} className="partner-logo">
                <img src={logo.src} alt={`Partner ${logo.id}`} loading="lazy" />
              </div>
            ))}

            {items.map((logo) => (
              <div key={`dup-${logo.id}`} className="partner-logo" aria-hidden="true">
                <img src={logo.src} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
