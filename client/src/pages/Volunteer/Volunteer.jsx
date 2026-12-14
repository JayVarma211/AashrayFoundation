import CmsPage from "../../components/Sections/CmsPage";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Volunteer.css";

const opportunities = [
  {
    title: "Field Volunteer",
    location: "Mumbai, Gujarat",
    type: "Part-time",
    desc: "Work directly with communities on education, hunger relief, and water conservation projects. Help distribute supplies and organize on-ground activities.",
  },
  {
    title: "Administrative Support",
    location: "Remote / Mumbai",
    type: "Flexible",
    desc: "Assist with documentation, data entry, coordination, and day-to-day operations. Help keep our foundation running smoothly.",
  },
  {
    title: "Digital & Social Media",
    location: "Remote",
    type: "Flexible",
    desc: "Manage our social media presence, create content, design graphics, and help spread awareness about our projects and initiatives.",
  },
  {
    title: "Fundraising & Events",
    location: "Mumbai",
    type: "Project-based",
    desc: "Organize fundraising events, reach out to potential donors, and help us build partnerships with corporates and individuals.",
  },
  {
    title: "Teaching & Mentoring",
    location: "Mumbai",
    type: "Part-time",
    desc: "Conduct classes, mentor children under Project VIDHYALAY, and help with skill development programs for women under Nari Tarang.",
  },
  {
    title: "Medical Outreach",
    location: "Mumbai, Thane",
    type: "On-call",
    desc: "Assist with medical camps, health awareness drives, and support Project LIFE-LINE in reaching patients who need critical care.",
  },
];

const benefits = [
  { icon: "badge", title: "Certificate of Service", desc: "Receive a recognized certificate for your contribution and hours served." },
  { icon: "groups", title: "Community Impact", desc: "Be part of a passionate team making real, measurable change in society." },
  { icon: "school", title: "Skill Development", desc: "Gain hands-on experience in social work, project management, and community outreach." },
  { icon: "diversity_3", title: "Networking", desc: "Connect with like-minded individuals, corporates, and industry professionals." },
  { icon: "favorite", title: "Personal Fulfillment", desc: "Experience the joy of giving back and making a difference in someone's life." },
  { icon: "trending_up", title: "Growth Opportunities", desc: "Outstanding volunteers get opportunities for leadership roles and paid positions." },
];

function VolunteerStatic() {
  const sectionRefs = useRef([]);
  const emptyForm = { name: "", email: "", phone: "", city: "", interest: "", availability: "", message: "" };
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSubmitted(false);
  };

  return (
    <main className="volunteer-page">
      <section className="volunteer-hero">
        <div className="section-container">
          <span className="detail-section-tag">Get involved</span>
          <h1>Volunteer With Us, Be the Change</h1>
          <p>
            Join our mission to create a Just, Equitable and Humane Society. Your
            time and skills can transform lives.
          </p>
        </div>
      </section>

      {/* WHY VOLUNTEER */}
      <section className="detail-intro" ref={(el) => (sectionRefs.current[3] = el)}>
        <div className="section-container">
          <div className="detail-intro-grid">
            <div className="detail-intro-text">
              <span className="detail-section-tag">Why volunteer</span>
              <h2>Make a Difference</h2>
              <p>
                At <strong>Ashray for Life Foundation (AFLF)</strong>, we believe that change starts with
                people like you. Whether you have a few hours a week or a few days a month, your contribution
                can create ripples of impact across our seven key sectors.
              </p>
              <p>
                From teaching children and feeding the hungry to providing medical aid and caring for the
                elderly — every volunteer plays a vital role in our mission. Join us and be part of something
                bigger than yourself.
              </p>
            </div>
            <div className="detail-intro-image">
              <div className="detail-image-frame glass">
                <img
                  src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246387/ashray/BUTTER.jpg"
                  alt="Volunteers working together"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="detail-mission" ref={(el) => (sectionRefs.current[4] = el)}>
        <div className="section-container">
          <h2>Benefits of Volunteering</h2>
          <p className="detail-section-subtitle">
            When you give your time, you gain so much more in return
          </p>
          <div className="detail-mission-grid detail-mission-grid-6">
            {benefits.map((b, i) => (
              <div key={i} className="detail-mission-card glass">
                <div className="volunteer-benefit-icon">
                  <span className="material-symbol">{b.icon}</span>
                </div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="detail-impact volunteer-opportunities" ref={(el) => (sectionRefs.current[5] = el)}>
        <div className="section-container">
          <span className="detail-section-tag">Open positions</span>
          <h2>Current Opportunities</h2>
          <p className="detail-section-subtitle">
            Find a role that matches your skills and interests
          </p>
          <div className="volunteer-opp-grid">
            {opportunities.map((opp, i) => (
              <div key={i} className="volunteer-opp-card glass">
                <div className="volunteer-opp-header">
                  <h3>{opp.title}</h3>
                  <span className="volunteer-opp-type">{opp.type}</span>
                </div>
                <p className="volunteer-opp-location">
                  <span className="material-symbol">location_on</span> {opp.location}
                </p>
                <p className="volunteer-opp-desc">{opp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="volunteer-form-section" ref={(el) => (sectionRefs.current[6] = el)}>
        <div className="section-container">
          <div className="volunteer-form-card glass">
            <span className="detail-section-tag">Apply now</span>
            <h2>Ready to Join?</h2>
            <p>Fill out the form below and our team will get in touch with you.</p>
            {submitted ? (
              <div className="volunteer-form-success">
                <span className="material-symbol">check_circle</span>
                <h3>Thank You, {form.name.split(" ")[0] || "Friend"}!</h3>
                <p>We have received your application{form.interest ? ` for ${form.interest}` : ""}. Our team will reach out to you soon.</p>
                <button type="button" className="btn-primary-glass" onClick={resetForm}>
                  Submit Another Application
                  <span className="material-symbol">restart_alt</span>
                </button>
              </div>
            ) : (
              <form className="volunteer-form" onSubmit={handleSubmit}>
                <div className="volunteer-form-row">
                  <div className="volunteer-form-group">
                    <label htmlFor="volunteer-name">Full Name *</label>
                    <input id="volunteer-name" name="name" type="text" required placeholder="Your full name" value={form.name} onChange={handleFormChange} />
                  </div>
                  <div className="volunteer-form-group">
                    <label htmlFor="volunteer-email">Email Address *</label>
                    <input id="volunteer-email" name="email" type="email" required placeholder="your@email.com" value={form.email} onChange={handleFormChange} />
                  </div>
                </div>
                <div className="volunteer-form-row">
                  <div className="volunteer-form-group">
                    <label htmlFor="volunteer-phone">Phone Number</label>
                    <input id="volunteer-phone" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleFormChange} />
                  </div>
                  <div className="volunteer-form-group">
                    <label htmlFor="volunteer-city">City</label>
                    <input id="volunteer-city" name="city" type="text" placeholder="e.g. Mumbai" value={form.city} onChange={handleFormChange} />
                  </div>
                </div>
                <div className="volunteer-form-row">
                  <div className="volunteer-form-group">
                    <label htmlFor="volunteer-interest">Area of Interest *</label>
                    <select id="volunteer-interest" name="interest" required value={form.interest} onChange={handleFormChange} className={form.interest ? "" : "is-placeholder"}>
                      <option value="" disabled>Select an opportunity</option>
                      {opportunities.map((opp, i) => (
                        <option key={i} value={opp.title}>{opp.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="volunteer-form-group">
                    <label htmlFor="volunteer-availability">Availability *</label>
                    <select id="volunteer-availability" name="availability" required value={form.availability} onChange={handleFormChange} className={form.availability ? "" : "is-placeholder"}>
                      <option value="" disabled>When can you volunteer?</option>
                      <option value="Weekends">Weekends</option>
                      <option value="Weekdays">Weekdays</option>
                      <option value="Evenings">Evenings</option>
                      <option value="Flexible - Anytime">Flexible - Anytime</option>
                    </select>
                  </div>
                </div>
                <div className="volunteer-form-group">
                  <label htmlFor="volunteer-message">Why do you want to volunteer with AFLF? *</label>
                  <textarea id="volunteer-message" name="message" rows={4} required placeholder="Tell us about yourself and why you'd like to join us..." value={form.message} onChange={handleFormChange}></textarea>
                </div>
                <button type="submit" className="btn-primary-glass volunteer-submit">
                  Submit Application
                  <span className="material-symbol">send</span>
                </button>
                <p className="volunteer-form-note">
                  We respect your privacy. Your details are only used to contact you about volunteering.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="detail-cta">
        <div className="section-container">
          <h2>Have Questions?</h2>
          <p>Reach out to us and we will be happy to help you find the right volunteer opportunity.</p>
          <div className="detail-cta-btns">
            <Link to="/ContactUs" className="btn-primary-glass">Contact Us</Link>
            <Link to="/donate" className="btn-secondary-glass">Support Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function Volunteer() {
  return <CmsPage route="/volunteer" fallback={VolunteerStatic} className="volunteer-page" />;
}
