import CmsPage from "../../components/Sections/CmsPage";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Programs.css";

const programs = [
  {
    id: 1,
    title: "Project Vidhyalay",
    desc: "Breaking the cycle of illiteracy by ensuring every underprivileged child has access to quality education.",
    tag: "Education",
    icon: "school",
    link: "/programs/education",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246389/ashray/education/Education1.jpg",
  },
  {
    id: 2,
    title: "Nari Tarang",
    desc: "Empowering women with skills, confidence, and opportunities to lead independent and dignified lives.",
    tag: "Women Empowerment",
    icon: "diversity_3",
    link: "/programs/women-empowerment",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246506/ashray/NariTarang/img1.jpg",
  },
  {
    id: 3,
    title: "Zero Hunger Drive",
    desc: "Fighting hunger by providing nutritious meals and ensuring no one sleeps hungry.",
    tag: "Food & Nutrition",
    icon: "restaurant",
    link: "/programs/zero-hunger-drive",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246597/ashray/ZeroHunger/Hunger5.jpg",
  },
  {
    id: 4,
    title: "Project JAL",
    desc: "Ensuring access to clean and safe water for healthier communities and a sustainable future.",
    tag: "Clean Water",
    icon: "water_drop",
    link: "/programs/jal-project",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246493/ashray/jal/jal2.jpg",
  },
  {
    id: 5,
    title: "Ashray Ka Aashra",
    desc: "Providing care, education, and hope to orphaned children for a brighter tomorrow.",
    tag: "Orphan Care",
    icon: "house",
    link: "/programs/orphanage",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246333/ashray/Ashray/img1.jpg",
  },
  {
    id: 6,
    title: "Life-Line",
    desc: "Providing life-saving medical care and critical surgery support to those who cannot afford it.",
    tag: "Medical",
    icon: "medical_services",
    link: "/programs/medical",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246494/ashray/medical/img2.jpg",
  },
  {
    id: 7,
    title: "Sahara",
    desc: "Supporting elderly individuals with care, dignity, and companionship for a better quality of life.",
    tag: "Elderly Care",
    icon: "elderly",
    link: "/programs/old-age-home",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246518/ashray/oldage/img1.jpg",
  },
  {
    id: 8,
    title: "Pashupremi",
    desc: "Rescue and welfare programs for animals, ensuring compassion for every living being.",
    tag: "Animal Welfare",
    icon: "pets",
    link: "/programs/pashu-premi",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246541/ashray/Pashu/img1.jpg",
  },
];

function ProgramsStatic() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".prog-card").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="programs-page">
      <section className="bsct-home-hero-section">
        <picture>
          <source media="(max-width: 768px)" srcSet="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246344/ashray/banner-mobile-photo.jpg" />
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg" alt="Our Programs" />
        </picture>
      </section>
      {/* HERO */}
      <section className="prog-hero">
        <div className="section-container">
          <div className="prog-hero-content">
            <span className="prog-hero-badge glass">Our Initiatives</span>
            <h1 className="prog-hero-title">Our Programs</h1>
            <p className="prog-hero-desc">
              We work tirelessly to transform lives through education, healthcare, community support, and sustainable development initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAMS GRID */}
      <section className="prog-grid-section">
        <div className="section-container">
          <div className="prog-grid">
            {programs.map((p, i) => (
              <Link to={p.link} key={p.id} className="prog-card">
                <div className="prog-card-inner glass">
                  <div className="prog-card-image">
                    <img src={p.image} alt={p.title} loading="lazy" />
                    <div className="prog-card-image-overlay" />
                  </div>
                  <div className="prog-card-icon-wrap">
                    <span className="material-symbol">{p.icon}</span>
                  </div>
                  <div className="prog-card-body">
                    <h2 className="prog-card-title">{p.title}</h2>
                    <p className="prog-card-desc">{p.desc}</p>
                    <span className="prog-card-tag">{p.tag}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function Programs() {
  return <CmsPage route="/programs" fallback={ProgramsStatic} className="programs-page" />;
}
