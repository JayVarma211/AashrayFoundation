import CmsPage from "../../components/Sections/CmsPage";
import { useState } from "react";
import "./ManagementTeam.css";

const teamMembers = [
  { id: 1, name: "Mr. Naresh Bhanushali", role: "President", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246564/ashray/team/naresh-bhanushali.jpg" },
  { id: 2, name: "Mr. Mihir Shah", role: "Secretary", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246558/ashray/team/a2.jpg" },
  { id: 4, name: "Mrs. Prachi Dhanawade", role: "Accounts Executive", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246567/ashray/team/prachi-dhanawade.jpg" },
  { id: 5, name: "Mr. Deepak Karkera", role: "Team Member", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246561/ashray/team/deepak-karkera.jpg" },
  
  { id: 7, name: "Mrs. Kshitija Jadhav", role: "Team Member", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246563/ashray/team/kshitija-jadhav.jpg" },
  { id: 8, name: "Mrs. Varsha Sakhariya", role: "Team Member", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246568/ashray/team/varsha-sakhariya.jpg" },
  { id: 9, name: "Mrs. Pooja Pal", role: "Team Member", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246565/ashray/team/pooja-pal.jpg" },
  { id: 10, name: "Miss. Hiral Waghela", role: "Team Member", photo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246562/ashray/team/hiral-waghela.jpg" },
];

const initials = (name) => {
  const parts = name.replace(/^(Mr|Mrs|Ms|Miss)\.\s*/, "").split(" ");
  return parts.map((p) => p[0]).join("").slice(0, 2);
};

const stripPrefix = (name) => name.replace(/^(Mr|Mrs|Ms|Miss)\.\s*/, "");

function ManagementTeamStatic() {
  const [imgError, setImgError] = useState({});

  return (
    <main className="management-page">
      {/* <section className="bsct-home-hero-section">
        <picture>
          <source media="(max-width: 768px)" srcSet="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246358/ashray/banner-mobile2.jpg" />
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg" alt="Management Team" />
        </picture>
      </section> */}
      {/* HERO */}
      {/* <section className="management-hero">
        <div className="management-hero-shape management-hero-shape--1" />
        <div className="management-hero-shape management-hero-shape--2" />
        <div className="section-container">
          <div className="management-hero-content">
            <span className="management-hero-badge glass">Board of Trustees</span>
            <h1>Management Team</h1>
            <p>Meet the dedicated individuals steering Ashray for Life Foundation toward a brighter future.</p>
          </div>
        </div>
      </section> */}

      {/* TEAM */}
      <section className="management-team">
        <div className="section-container">
          <h1>Board of Trustees / Executive Committee</h1>
          <p className="management-subtitle">
            The following individuals constitute the Board of Trustees and Executive Committee, entrusted with the governance, administration, strategic planning, and smooth functioning of the Trust.
          </p>
          <div className="management-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="management-card glass">
                <div className="management-card-photo">
                  {imgError[member.id] ? (
                    <div className="management-card-initials">{initials(member.name)}</div>
                  ) : (
                    <img
                      src={member.photo}
                      alt={stripPrefix(member.name)}
                      loading="lazy"
                      onError={() => setImgError((prev) => ({ ...prev, [member.id]: true }))}
                    />
                  )}
                </div>
                <div className="management-card-info">
                  <h2>{stripPrefix(member.name)}</h2>
                  <span className="management-card-role">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ManagementTeam() {
  return <CmsPage route="/about/management-team" fallback={ManagementTeamStatic} className="management-page" />;
}
