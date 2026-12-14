import "./Partners.css";

const defaultLogos = [
  { id: 3, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246528/ashray/partnerslogos/q23.jpg" },
  { id: 4, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246529/ashray/partnerslogos/q24.jpg" },
  { id: 5, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246530/ashray/partnerslogos/q25.jpg" },
  { id: 6, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246532/ashray/partnerslogos/q26.jpg" },
  { id: 7, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246533/ashray/partnerslogos/q27.jpg" },
  { id: 8, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246534/ashray/partnerslogos/q28.jpg" },
  { id: 9, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246534/ashray/partnerslogos/q29.jpg" },
  { id: 10, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246535/ashray/partnerslogos/q30.jpg" },
  { id: 11, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246536/ashray/partnerslogos/q31.jpg" },
  { id: 12, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246537/ashray/partnerslogos/q32.jpg" },
  { id: 13, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246537/ashray/partnerslogos/q33.jpg" },
  { id: 14, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246539/ashray/partnerslogos/q34.jpg" },
  { id: 15, src: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246539/ashray/partnerslogos/q35.jpg" },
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
