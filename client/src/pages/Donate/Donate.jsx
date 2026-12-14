import CmsPage from "../../components/Sections/CmsPage";
import { useRef, useState } from "react";
import QrCode from "../../components/Common/QrCode";
import "./Donate.css";

const RAZORPAY_TEST_KEY = "rzp_live_T1vEMMkRqw3jrw";

const causeIcons = {
  education: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  women: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M9 22v-4l-3-3 1-4" />
      <path d="M15 22v-4l3-3-1-4" />
      <path d="M12 11v5" />
    </svg>
  ),
  food: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <path d="M6 1v3M10 1v3M14 1v3" />
    </svg>
  ),
  medical: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  oldage: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  ashra: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
};

const causes = [
  {
    id: "education",
    label: "Education",
    icon: causeIcons.education,
    color: "#2e2c8a",
    title: "Support Education for Every Child",
    description:
      "Your donation helps provide quality education, school supplies, and learning opportunities to underprivileged children. Every child deserves access to knowledge and the chance to build a brighter future.",
    impact: [
      { emoji: "📚", text: "School supplies for 10 children" },
      { emoji: "🎒", text: "Backpacks & learning materials" },
      { emoji: "🏫", text: "Support after-school programs" },
    ],
    stats: { label: "Children Educated", value: "500+" },
  },
  {
    id: "women",
    label: "Women Empowerment",
    icon: causeIcons.women,
    color: "#2e2c8a",
    title: "Empower Women, Transform Lives",
    description:
      "Help us empower women with skills training, livelihood opportunities, and confidence to lead independent and dignified lives. Your support creates ripples of change that transform entire communities.",
    impact: [
      { emoji: "💼", text: "Vocational skills training" },
      { emoji: "💪", text: "Financial independence workshops" },
      { emoji: "🌟", text: "Leadership & confidence building" },
    ],
    stats: { label: "Women Empowered", value: "300+" },
  },
  {
    id: "food",
    label: "Food Kit",
    icon: causeIcons.food,
    color: "#2e2c8a",
    title: "Fight Hunger, Provide Nourishment",
    description:
      "Your contribution provides nutritious food kits to families struggling with hunger and food insecurity. No one should sleep hungry — together we can ensure every family has a meal.",
    impact: [
      { emoji: "🍚", text: "Rice, dal & staple food supplies" },
      { emoji: "🥛", text: "Milk & nutrition for children" },
      { emoji: "📦", text: "Monthly food kit distribution" },
    ],
    stats: { label: "Families Fed", value: "1000+" },
  },
  {
    id: "medical",
    label: "Medical",
    icon: causeIcons.medical,
    color: "#2e2c8a",
    title: "Save Lives with Critical Medical Care",
    description:
      "Support life-saving surgeries, medical treatments, and healthcare access for children and individuals who cannot afford care. Every heartbeat counts — your donation can save a life.",
    impact: [
      { emoji: "🏥", text: "Life-saving surgeries" },
      { emoji: "💊", text: "Essential medicines & treatments" },
      { emoji: "❤️", text: "Critical care for children" },
    ],
    stats: { label: "Lives Saved", value: "200+" },
  },
  {
    id: "oldage",
    label: "Old Age Home (Sahara)",
    icon: causeIcons.oldage,
    color: "#2e2c8a",
    title: "Give Dignity to Our Elders",
    description:
      "Your donation helps provide care, companionship, food, and medical support to elderly individuals in old-age homes. Help us ensure our seniors live their golden years with dignity and respect.",
    impact: [
      { emoji: "🏠", text: "Shelter & safe accommodation" },
      { emoji: "🍲", text: "Nutritious meals daily" },
      { emoji: "🎂", text: "Celebrations & companionship" },
    ],
    stats: { label: "Elders Cared For", value: "150+" },
  },
  {
    id: "ashra",
    label: "Project Ashra",
    icon: causeIcons.ashra,
    color: "#2e2c8a",
    title: "Empower a Child Through Education",
    description:
      "Your donation supports Project Ashra — a haven of free education for underprivileged children. We provide shelter, school supplies, and a nurturing environment where every child gets the chance to learn, grow, and dream of a brighter future.",
    impact: [
      { emoji: "📖", text: "Free education for orphaned children" },
      { emoji: "🎒", text: "School bags & stationery supplies" },
      { emoji: "🏡", text: "Safe shelter & nurturing care" },
    ],
    stats: { label: "Children Supported", value: "200+" },
  },
];

const amounts = [
  { value: 500, label: "₹500", desc: "Provides meals for a week" },
  { value: 1000, label: "₹1,000", desc: "School supplies for a child" },
  { value: 2000, label: "₹2,000", desc: "Medical checkup for 5 kids" },
  { value: 5000, label: "₹5,000", desc: "Food kit for 10 families" },
];

function DonateStatic() {
  const [activeTab, setActiveTab] = useState(causes[0].id);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [hoveredCause, setHoveredCause] = useState(null);
  const customInputRef = useRef(null);

  const cause = causes.find((c) => c.id === activeTab);

  const handleAmountClick = (amt) => {
    setSelectedAmount(amt);
    setCustomAmount("");
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  // Choosing the custom field clears any preset selection, even before typing.
  const handleCustomFocus = () => {
    setSelectedAmount(null);
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getAmount = () => {
    if (customAmount) return parseInt(customAmount, 10);
    if (selectedAmount) return selectedAmount;
    return 0;
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const amount = getAmount();
    if (!amount || amount < 1) return;

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert("Failed to load payment gateway. Please try again.");
      return;
    }

    const options = {
      key: RAZORPAY_TEST_KEY,
      amount: amount * 100,
      currency: "INR",
      name: "Ashray for Life Foundation",
      description: `Donation for ${cause.label}`,
      image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246342/ashray/Ashray-Foundation-logo.png",
      prefill: {
        name: form.name || "Donor",
        email: form.email || "donor@example.com",
        contact: form.phone || "9999999999",
      },
      notes: {
        cause: cause.label,
        message: form.message || "",
      },
      theme: { color: "#2e2c8a" },
      handler: function () {
        setSubmitted(true);
      },
      modal: {
        ondismiss: function () {},
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (submitted) {
    return (
      <div className="donate-page">
      {/* <section className="bsct-home-hero-section">
        <picture>
          <source media="(max-width: 768px)" srcSet="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246379/ashray/banner-mobile7.jpg" />
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg" alt="Donate" />
        </picture>
      </section> */}
      <section className="donate-hero">
        <div className="container">
          <h1>Donate</h1>
          <p>Your generosity makes our work possible. Thank you!</p>
        </div>
      </section>
        <section className="container">
          <div className="donate-success">
            <div className="donate-success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#4a6fa5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2>Thank You for Your Donation!</h2>
            <p>Your support helps us continue our mission. A confirmation email will be sent to you shortly.</p>
            <button className="donate-btn" onClick={() => { setSubmitted(false); setSelectedAmount(null); setCustomAmount(""); setForm({ name: "", email: "", phone: "", message: "" }); }}>
              Make Another Donation
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="donate-page">
      {/* <section className="bsct-home-hero-section">
        <picture>
          <source media="(max-width: 768px)" srcSet="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246379/ashray/banner-mobile7.jpg" />
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg" alt="Donate" />
        </picture>
      </section> */}
      <section className="donate-hero">
        <div className="container">
          <h1>Donate</h1>
          <p>Your generosity helps us create lasting change in the lives of those who need it most.</p>
        </div>
      </section>

      <section className="donate-main">
        <div className="container">
          <div className="donate-mobile-select">
            <label htmlFor="donate-cause">Choose a cause</label>
            <select
              id="donate-cause"
              value={activeTab}
              onChange={(event) => setActiveTab(event.target.value)}
            >
              {causes.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="donate-tabs">
            {causes.map((c) => (
              <button
                key={c.id}
                className={`donate-tab ${activeTab === c.id ? "active" : ""}`}
                onClick={() => setActiveTab(c.id)}
                onMouseEnter={() => setHoveredCause(c.id)}
                onMouseLeave={() => setHoveredCause(null)}
              >
                <span className="donate-tab-icon">{c.icon}</span>
                <span className="donate-tab-label">{c.label}</span>
              </button>
            ))}
          </div>

          <div className="donate-content">
            <div className="donate-info">
              <div className="donate-info-header">
                <div className="donate-info-icon" style={{ background: cause.color }}>
                  {cause.icon}
                </div>
                <div>
                  <h2>{cause.title}</h2>
                </div>
              </div>

              <p className="donate-info-desc">{cause.description}</p>

              <div className="donate-impact-list">
                <h3>Your donation will help:</h3>
                <ul>
                  {cause.impact.map((item, i) => (
                    <li key={i}>
                      <svg className="impact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="donate-trust">
                <h3>Donate with confidence:</h3>
                <div className="donate-trust-item">
                  <span className="material-symbol">verified</span>
                  <div className="donate-trust-text">
                    <strong>100% Transparent Funds</strong>
                    <small>Every rupee is audited and reported to donors.</small>
                  </div>
                </div>
                <div className="donate-trust-item">
                  <span className="material-symbol">receipt_long</span>
                  <div className="donate-trust-text">
                    <strong>80G Tax Exemption</strong>
                    <small>Get tax benefits on your donation.</small>
                  </div>
                </div>
                <div className="donate-trust-item">
                  <span className="material-symbol">lock</span>
                  <div className="donate-trust-text">
                    <strong>Safe & Secure Payment</strong>
                    <small>Encrypted transactions powered by Razorpay.</small>
                  </div>
                </div>
              </div>

              <div className="donate-stats-card">
                <span className="donate-stats-value">{cause.stats.value}</span>
                <span className="donate-stats-label">{cause.stats.label}</span>
              </div>
            </div>

            <form className="donate-form" onSubmit={handlePayment}>
              <h3>Choose Your Amount</h3>
              <div className="donate-amounts">
                {amounts.map((amt) => (
                  <button
                    key={amt.value}
                    type="button"
                    className={`donate-amount-btn ${selectedAmount === amt.value ? "active" : ""}`}
                    onClick={() => handleAmountClick(amt.value)}
                  >
                    <span className="donate-amount-value">{amt.label}</span>
                    <span className="donate-amount-desc">{amt.desc}</span>
                  </button>
                ))}
                <div
                  className={`donate-custom-amount ${customAmount ? "active" : ""}`}
                  onClick={() => customInputRef.current?.focus()}
                >
                  <span className="donate-amount-value">Custom</span>
                  <div className="donate-custom-input-wrap">
                    <span className="donate-currency">₹</span>
                    <input
                      ref={customInputRef}
                      type="number"
                      placeholder="Enter amount"
                      aria-label="Custom donation amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      onFocus={handleCustomFocus}
                    />
                  </div>
                </div>
              </div>

              <h3>Your Details</h3>
              <div className="donate-form-row">
                <div className="donate-form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleFormChange} required />
                </div>
                <div className="donate-form-group">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleFormChange} required />
                </div>
              </div>
              <div className="donate-form-group">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" placeholder="+91 99999 99999" value={form.phone} onChange={handleFormChange} />
              </div>
              <div className="donate-form-group">
                <label htmlFor="message">Message (Optional)</label>
                <textarea id="message" name="message" rows="3" placeholder="Write a message..." value={form.message} onChange={handleFormChange}></textarea>
              </div>

              <button type="submit" className="donate-submit" disabled={!getAmount() || getAmount() < 1}>
                {getAmount() ? <>Donate ₹{getAmount().toLocaleString()}</> : "Select an Amount"}
              </button>

              <p className="donate-secure">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Secure payment via Razorpay
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ===== BANK DETAILS ===== */}
      <section className="donate-bank">
        <div className="container">
          <div className="bank-card">
            <div className="bank-details">
              <h2>Bank Details</h2>
              <p className="bank-subtitle">You can donate directly via bank transfer using the details below.</p>
              <ul className="bank-list">
                <li>
                  <span className="bank-label">Account Name</span>
                  <strong className="bank-value">Ashray For Life Foundation</strong>
                </li>
                <li>
                  <span className="bank-label">Bank</span>
                  <strong className="bank-value">Axis Bank (Malad-West)</strong>
                </li>
                <li>
                  <span className="bank-label">Account No</span>
                  <strong className="bank-value">923010009459428</strong>
                </li>
                <li>
                  <span className="bank-label">IFSC Code</span>
                  <strong className="bank-value">UTIB0004707</strong>
                </li>
              </ul>
            </div>
            <div className="bank-qr">
              <QrCode
                src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246550/ashray/qr-code.jpg"
                alt="Donation QR code"
                className="donate-qr"
              />
              <p>Scan to donate via UPI</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Donate() {
  return <CmsPage route="/donate" fallback={DonateStatic} className="donate-page" />;
}
