/**
 * Seed content — a snapshot of the copy that currently lives inside the JSX
 * files. `npm run db:seed` writes this into Neon once; after that the admin
 * panel owns the content and the seed is skipped for pages that already have
 * sections (use `--force` to overwrite).
 *
 * Section shapes are documented in ADMIN-SETUP.md.
 */

export const settings = [
  {
    key: "org",
    is_public: true,
    value: {
      name: "Ashray for Life Foundation",
      shortName: "AFLF",
      logo: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246342/ashray/Ashray-Foundation-logo.png",
      tagline: "Sampoorn Samaj Seva — holistic social service.",
      foundedYear: 2022,
      founder: "Mr. Naresh Bhanushali",
      email: "ashrayforlifefoundation@gmail.com",
      phone: "+91 99300 28300",
      address:
        "Unit - 218, 2nd Floor, Auris Galleria, New Link Road, Auris Serenity, Malad (West), Mumbai - 400064.",
      bank: {
        accountName: "Ashray For Life Foundation",
        bank: "Axis Bank (Malad-West)",
        accountNumber: "923010009459428",
        ifsc: "UTIB0004707",
      },
    },
  },
  {
    key: "socials",
    is_public: true,
    value: {
      facebook: "https://www.facebook.com/share/1DvP7Ne98A/?mibextid=wwXIfr",
      instagram: "https://www.instagram.com/aflf_official?igsh=ZWxjb284a2Jjem12",
      youtube: "https://youtube.com/@ashrayforlifefoundation?si=Ys1DRMk-bzcjt-Or",
    },
  },
  {
    key: "donation",
    is_public: true,
    value: {
      upiId: "ashrayforlifefoundation@upi",
      qrImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246550/ashray/qr-code.jpg",
      presets: [500, 1000, 2500, 5000, 10000],
      note: "Every rupee is audited and reported to donors.",
    },
  },
  {
    key: "nav",
    is_public: true,
    value: [
      {
        label: "About Us",
        path: "/about",
        children: [
          { label: "Who We Are", path: "/about" },
          { label: "Management Team", path: "/about/management-team" },
          { label: "Legal Documents", path: "/about/legal-documents" },
        ],
      },
      {
        label: "Our Projects",
        path: "/programs",
        children: [
          { label: "Vidhyalaya", path: "/programs/education" },
          { label: "Nari Tarang", path: "/programs/women-empowerment" },
          { label: "Zero Hunger Drive", path: "/programs/zero-hunger-drive" },
          { label: "Project JAL", path: "/programs/jal-project" },
          { label: "Ashray Ka Aashra", path: "/programs/orphanage" },
          { label: "Sahara", path: "/programs/medical" },
          { label: "Ashray Ka Aashram", path: "/programs/old-age-home" },
          { label: "Pashu Premi", path: "/programs/pashu-premi" },
        ],
      },
      { label: "Gallery", path: "/gallery" },
      { label: "Get Involved", path: "/volunteer" },
      { label: "Contact Us", path: "/ContactUs" },
    ],
  },
  {
    key: "footer",
    is_public: true,
    value: {
      about: "A non-profit organisation working across seven sectors of social development.",
      columns: [
        {
          title: "About Us",
          links: [
            { label: "Management Team", path: "/about/management-team" },
            { label: "Legal Documents", path: "/about/legal-documents" },
            { label: "Gallery", path: "/gallery" },
          ],
        },
        {
          title: "Our Projects",
          links: [
            { label: "Vidhyalaya", path: "/programs/education" },
            { label: "Nari Tarang", path: "/programs/women-empowerment" },
            { label: "Zero Hunger Drive", path: "/programs/zero-hunger-drive" },
            { label: "Project JAL", path: "/programs/jal-project" },
            { label: "Ashray Ka Aashra", path: "/programs/orphanage" },
            { label: "Sahara", path: "/programs/medical" },
            { label: "Ashray Ka Aashram", path: "/programs/old-age-home" },
            { label: "Pashu Premi", path: "/programs/pashu-premi" },
          ],
        },
        {
          title: "Get Involved",
          links: [
            { label: "Volunteer", path: "/volunteer" },
            { label: "Donate", path: "/donate" },
          ],
        },
        {
          title: "Contact Us",
          links: [{ label: "Get in Touch", path: "/ContactUs" }],
        },
      ],
      regNumber: "Reg. No. E-37237, Mumbai, Maharashtra",
      copyright: "© 2022 Ashray for Life Foundation",
    },
  },
  {
    key: "seo",
    is_public: true,
    value: {
      defaultTitle: "Ashray for Life Foundation — Sampoorn Samaj Seva",
      defaultDescription:
        "Ashray for Life Foundation (AFLF) is an NGO founded in 2022 in Vadodara, Gujarat, working across education, hunger, water, women empowerment, orphan care, medical aid and old-age care.",
      ogImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg",
    },
  },
];

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "dtd7q0yi";
const CLOUD = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_1600,c_limit`;

const PROJECTS = [
  {
    title: "Project Vidhyalay",
    description: "Education initiatives for underprivileged children.",
    tag: "Education",
    link: "/programs/education",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246389/ashray/education/Education1.jpg",
  },
  {
    title: "Zero Hunger Drive",
    description: "Eradicating hunger through food distribution and nutrition programs.",
    tag: "Food & Nutrition",
    link: "/programs/zero-hunger-drive",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246597/ashray/ZeroHunger/Hunger5.jpg",
  },
  {
    title: "Project JAL",
    description: "Clean water access for rural communities through conservation and filtration.",
    tag: "Clean Water",
    link: "/programs/jal-project",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246493/ashray/jal/jal2.jpg",
  },
  {
    title: "Project Nari Tarang",
    description: "Empowering women with education, skills, and self-reliance opportunities.",
    tag: "Women Empowerment",
    link: "/programs/women-empowerment",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246506/ashray/NariTarang/img1.jpg",
  },
  {
    title: "Project Ashray ka Aashra",
    description: "Comprehensive care for orphaned children.",
    tag: "Orphan Care",
    link: "/programs/orphanage",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246333/ashray/Ashray/img1.jpg",
  },
  {
    title: "Project Sahara",
    description: "Creating opportunities for self-reliance.",
    tag: "Disability Support",
    link: "/programs/old-age-home",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246553/ashray/Sahara/img2.jpg",
  },
  {
    title: "Project Ashray ka Aashram",
    description: "Dignified support and homes for the elderly.",
    tag: "Elderly Care",
    link: "/programs/old-age-home",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246518/ashray/oldage/img1.jpg",
  },
  {
    title: "Project Pashu Premi",
    description: "Providing care, rescue, and protection for stray and vulnerable animals.",
    tag: "Animal Welfare",
    link: "/programs/pashu-premi",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246541/ashray/Pashu/img1.jpg",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "The level of transparency and professional dedication seen at AFLF is rare. Every time I visit one of their projects, I am moved by the tangible progress and the genuine love the team has for their work.",
    name: "Dr. Rajesh Sharma",
    role: "Corporate Partner, Global Health Ltd",
    initials: "RS",
    color: "accent",
  },
  {
    quote:
      "As a monthly donor, I get regular updates that actually show me where my money goes. From a well being dug to an animal being rescued, it makes me feel like I am truly part of the change.",
    name: "Ananya Patel",
    role: "Monthly Supporter Since 2018",
    initials: "AP",
    color: "primary",
  },
  {
    quote:
      "Volunteering with AFLF has been a life-changing experience. The team's dedication to holistic social service is inspiring, and every moment spent serving the community is deeply fulfilling.",
    name: "Rohit Verma",
    role: "Volunteer, Project VIDHYALAY",
    initials: "RV",
    color: "accent",
  },
  {
    quote:
      "I have seen firsthand how Project JAL has transformed our village. Clean water has given our children health and our women freedom. AFLF's transparency and commitment are unmatched.",
    name: "Sunita Devi",
    role: "Community Leader, Rajasthan",
    initials: "SD",
    color: "primary",
  },
];

const STORIES = [
  {
    tag: "Impact Story",
    date: "Oct 12, 2024",
    title: "From Support to Self-Reliance",
    description:
      "Through our community initiatives, individuals facing difficult circumstances received the resources, guidance, and opportunities needed to rebuild their lives and move towards a brighter future.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246572/ashray/Volunteers1.jpg",
  },
  {
    tag: "Project News",
    date: "Sep 28, 2024",
    title: "Sustainable water solutions reach 5 new villages",
    description:
      "Project JAL has successfully implemented solar-powered filtration plants in the drought-hit regions of Rajasthan, serving over 2000 families.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246574/ashray/Volunteers2.jpg",
  },
  {
    tag: "Volunteer Spotlight",
    date: "Sep 15, 2024",
    title: "Finding purpose in the golden years of others",
    description:
      "Meet our longest-serving volunteer, Arun, who has dedicated his weekends for 5 years to ensuring the residents of Sahara never feel alone.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246577/ashray/Volunteers3.jpg",
  },
];

const PARTNER_LOGOS = [
  "q23.jpg", "q24.jpg", "q25.jpg", "q26.jpg", "q27.jpg", "q28.jpg", "q29.jpg",
  "q30.jpg", "q31.jpg", "q32.jpg", "q33.jpg", "q34.jpg", "q35.jpg",
].map((file, index) => ({
  data: { name: `Partner ${index + 1}` },
  image: `${CLOUD}/ashray/partnerslogos/${file}`,
}));

const SECTORS = [
  { name: "Education", icon: "school" },
  { name: "Zero Hunger Drive", icon: "restaurant" },
  { name: "Water Conservation", icon: "water_drop" },
  { name: "Women Empowerment", icon: "diversity_3" },
  { name: "Orphanage", icon: "home" },
  { name: "Medical Aid", icon: "medical_services" },
  { name: "Old-Age Homes", icon: "elderly" },
];

const GALLERY_GROUPS = [
  { title: "Vidhyalaya", images: ["vidhyalay1.jpg", "vidhyalay2.jpg", "vidhyalay3.jpg", "vidhyalay4.jpg"] },
  { title: "Nari Tarang", images: ["nari1.jpg", "nari2.jpg", "nari3.jpg"] },
  { title: "Zero Hunger Drive", images: ["hunger1.jpg", "hunger2.jpg", "hunger3.jpg", "hunger4.jpg"] },
  { title: "Project Jal", images: ["jal1.jpg", "jal2.jpg", "jal3.jpg"] },
  { title: "Ashray Ka Aashram", images: ["sahara1.jpg", "sahara2.jpg", "sahara3.jpg", "sahara4.jpg"] },
  { title: "Sahara", images: ["img5.jpg", "img4.jpg", "img3.jpg"] },
  { title: "Ashray Ka Aashra", images: ["aka1.jpg", "aka2.jpg", "aka3.jpg"] },
  { title: "Pashu Premi", images: ["pashu1.jpg", "pashu2.jpg", "pashu3.jpg"] },
];

const DOCUMENTS = [
  {
    title: "Registration Certificate",
    type: "Certificate",
    description: "Official trust registration under the Indian Trusts Act.",
    file: "/documents/Registration-certificate-Ashray-for-Life-Foundation.pdf",
  },
  {
    title: "PAN Card",
    type: "Tax",
    description: "Permanent Account Number issued by Income Tax Department.",
    file: "/documents/pancard.pdf",
  },
  {
    title: "80G Certificate",
    type: "Tax Exemption",
    description: "Enables donors to claim 50% tax exemption under Section 80G.",
    file: "/documents/80G-CERTIFICATE-1.pdf",
  },
  {
    title: "Niti Aayog Registration",
    type: "Government",
    description: "Registered with NITI Aayog — unique ID for transparency.",
    file: "/documents/ASHRAY-NITI-AAYOG.pdf",
  },
  {
    title: "12A Certificate",
    type: "Tax Exemption",
    description: "Exempts trust income from taxation under Section 12A.",
    file: "/documents/PROVISIONAL-ORDER-OF-12A-1.pdf",
  },
  {
    title: "AFLF CSR Certificate",
    type: "Certificate",
    description:
      "CSR certification in recognition of Ashray for Life Foundation's contributions.",
    file: "/documents/AFLF-CSR-Certificate.pdf",
  },
];

const TEAM = [
  { name: "Mr. Naresh Bhanushali", role: "President", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246564/ashray/team/naresh-bhanushali.jpg" },
  { name: "Mr. Mihir Shah", role: "Secretary", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246558/ashray/team/a2.jpg" },
  { name: "Mrs. Prachi Dhanawade", role: "Accounts Executive", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246567/ashray/team/prachi-dhanawade.jpg" },
  { name: "Mr. Deepak Karkera", role: "Team Member", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246561/ashray/team/deepak-karkera.jpg" },
  { name: "Mrs. Kshitija Jadhav", role: "Team Member", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246563/ashray/team/kshitija-jadhav.jpg" },
  { name: "Mrs. Varsha Sakhariya", role: "Team Member", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246568/ashray/team/varsha-sakhariya.jpg" },
  { name: "Mrs. Pooja Pal", role: "Team Member", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246565/ashray/team/pooja-pal.jpg" },
  { name: "Miss. Hiral Waghela", role: "Team Member", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246562/ashray/team/hiral-waghela.jpg" },
];

const PROGRAM_PAGES = [
  {
    path: "/programs/education",
    title: "Project Vidhyalay",
    badge: "PROJECT VIDHYALAY",
    heading: "Education for All, Hope for Every Child",
    description:
      "Breaking the cycle of illiteracy and poverty by ensuring every underprivileged child has access to quality education.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246392/ashray/education/Education2.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246389/ashray/education/Education1.jpg",
    gallery: ["Education2.jpg", "Education3.jpg", "Education4.jpg", "Education5.jpg", "Education6.jpg", "Education78.jpg"].map((f) => `${CLOUD}/ashray/education/${f}`),
    stats: [
      { value: "500+", label: "Children Educated" },
      { value: "200+", label: "Women Empowered" },
      { value: "50+", label: "Communities Reached" },
      { value: "100%", label: "Dedicated to Change" },
    ],
  },
  {
    path: "/programs/women-empowerment",
    title: "Nari Tarang",
    badge: "NARI TARANG",
    heading: "Empowering Women, Strengthening Communities",
    description:
      "Skills, confidence and opportunities so every woman can lead an independent and dignified life.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246506/ashray/NariTarang/img1.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246507/ashray/NariTarang/img2.jpg",
    gallery: ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "img6.jpg"].map((f) => `${CLOUD}/ashray/NariTarang/${f}`),
    stats: [
      { value: "1,200+", label: "Women Trained" },
      { value: "80+", label: "Self-Help Groups" },
      { value: "35", label: "Villages Reached" },
      { value: "100%", label: "Community Driven" },
    ],
  },
  {
    path: "/programs/zero-hunger-drive",
    title: "Zero Hunger Drive",
    badge: "ZERO HUNGER DRIVE",
    heading: "No One Should Sleep Hungry",
    description:
      "Nutritious meals, ration support and nutrition programmes for families facing food insecurity.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246597/ashray/ZeroHunger/Hunger5.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246590/ashray/ZeroHunger/Hunger1.jpg",
    gallery: ["Hunger1.jpg", "Hunger3.jpg", "Hunger4.jpg", "Hunger5.jpg", "Hunger6.jpg", "Hunger7.jpg"].map((f) => `${CLOUD}/ashray/ZeroHunger/${f}`),
    stats: [
      { value: "50,000+", label: "Meals Served" },
      { value: "2,000+", label: "Families Supported" },
      { value: "40+", label: "Distribution Drives" },
      { value: "100%", label: "Hygiene Assured" },
    ],
  },
  {
    path: "/programs/jal-project",
    title: "Project JAL",
    badge: "PROJECT JAL",
    heading: "Clean Water, Healthier Communities",
    description:
      "Water conservation, filtration and access programmes that bring safe water within reach.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246493/ashray/jal/jal2.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246491/ashray/jal/jal.jpg",
    gallery: ["jal.jpg", "jal2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "imgjal1.jpg"].map((f) => `${CLOUD}/ashray/jal/${f}`),
    stats: [
      { value: "5", label: "Villages Served" },
      { value: "2,000+", label: "Families Reached" },
      { value: "12", label: "Water Structures" },
      { value: "100%", label: "Solar Powered" },
    ],
  },
  {
    path: "/programs/orphanage",
    title: "Ashray Ka Aashra",
    badge: "ASHRAY KA AASHRA",
    heading: "A Safe Home and a Brighter Tomorrow",
    description:
      "Shelter, education and emotional support for orphaned and vulnerable children.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246333/ashray/Ashray/img1.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246334/ashray/Ashray/img2.jpg",
    gallery: ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "img6.jpg"].map((f) => `${CLOUD}/ashray/Ashray/${f}`),
    stats: [
      { value: "120+", label: "Children Cared For" },
      { value: "6", label: "Care Homes" },
      { value: "100%", label: "Education Access" },
      { value: "24/7", label: "Care Support" },
    ],
  },
  {
    path: "/programs/medical",
    title: "Life-Line",
    badge: "LIFE-LINE",
    heading: "Life-Saving Care for Those Who Cannot Afford It",
    description:
      "Medical camps, surgery support and critical care for families with no means to pay.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246494/ashray/medical/img2.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246495/ashray/medical/img3.jpg",
    gallery: ["img2.jpeg", "img3.jpeg", "img4.jpg", "img5.jpeg", "img6.jpeg"].map((f) => `${CLOUD}/ashray/medical/${f}`),
    stats: [
      { value: "800+", label: "Patients Treated" },
      { value: "60+", label: "Surgeries Supported" },
      { value: "25", label: "Medical Camps" },
      { value: "100%", label: "Free of Cost" },
    ],
  },
  {
    path: "/programs/old-age-home",
    title: "Sahara",
    badge: "PROJECT SAHARA",
    heading: "Dignity and Companionship in the Golden Years",
    description:
      "Safe shelter, healthcare and companionship for elderly people who have nowhere else to turn.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246518/ashray/oldage/img1.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246519/ashray/oldage/img2.jpg",
    gallery: ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "img6.jpg"].map((f) => `${CLOUD}/ashray/oldage/${f}`),
    stats: [
      { value: "90+", label: "Elders Supported" },
      { value: "3", label: "Care Centres" },
      { value: "7", label: "Day-Care Services" },
      { value: "100%", label: "Dignified Care" },
    ],
  },
  {
    path: "/programs/pashu-premi",
    title: "Pashupremi",
    badge: "PASHUPREMI",
    heading: "Compassion for Every Paw",
    description:
      "Rescue, treatment and rehabilitation for stray and injured animals.",
    image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246541/ashray/Pashu/img1.jpg",
    introImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246542/ashray/Pashu/img2.jpg",
    gallery: ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "img6.jpg"].map((f) => `${CLOUD}/ashray/Pashu/${f}`),
    stats: [
      { value: "1,500+", label: "Animals Rescued" },
      { value: "400+", label: "Sterilisations" },
      { value: "12", label: "Feeding Points" },
      { value: "100%", label: "Volunteer Led" },
    ],
  },
];

const GALLERY_IMAGE_BASE = `${CLOUD}/ashray/gallery`;

function programSections(program) {
  return [
    {
      type: "detailHero",
      eyebrow: program.badge,
      heading: program.heading,
      subheading: program.description,
      image: program.image,
    },
    {
      type: "detailIntro",
      eyebrow: "Welcome to",
      heading: program.title,
      body:
        `At AFLF (Ashray for Life Foundation) we are committed to sustainable, community-led change. ` +
        `Through ${program.title}, we work alongside local partners and volunteers to deliver measurable impact ` +
        `for the people who need it most.`,
      image: program.introImage,
    },
    {
      type: "detailStats",
      items: program.stats.map((stat) => ({ data: stat })),
    },
    {
      type: "gallery",
      heading: "Moments from the Field",
      subheading: "Every picture tells a story of hope and transformation.",
      items: program.gallery.map((src) => ({
        data: { title: program.title },
        image: src,
      })),
    },
    {
      type: "cta",
      heading: "Support Our Mission",
      subheading: `Your support can help us reach more people through ${program.title}.`,
      settings: {
        primaryCta: { label: "Donate Now", to: "/donate" },
        secondaryCta: { label: "Become a Volunteer", to: "/volunteer" },
      },
    },
  ];
}

export const pages = [
  {
    path: "/",
    name: "Home",
    nav_label: "Home",
    seo_title: "Ashray for Life Foundation — Sampoorn Samaj Seva",
    seo_description:
      "Creating a better future together through education, hunger relief, clean water, women empowerment, orphan care, medical aid and old-age care.",
    sections: [
      {
        type: "banner",
        image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg",
        mobileImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246344/ashray/banner-mobile-photo.jpg",
        image_alt: "Ashray for Life Foundation volunteers",
      },
      {
        type: "hero",
        eyebrow: "Empowering Lives Since 2022",
        heading: "Creating A Better Future Together",
        subheading:
          "We are dedicated to providing sustainable support for those in need, bridging the gap between hope and reality through community-driven initiatives.",
        image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246386/ashray/banner1.jpg",
        image_alt: "Children smiling",
        settings: {
          headingPrefix: "Creating A Better ",
          headingAccent: "Future Together",
          primaryCta: { label: "Donate Now", to: "/donate", icon: "volunteer_activism" },
          secondaryCta: { label: "Learn Our Story", to: "/about" },
        },
      },
      {
        type: "stats",
        heading: "Who We Are",
        body:
          "Ashray for Life Foundation (AFLF), established in 2022 by Mr. Naresh Bhanushali in Vadodara, Gujarat, is a non-profit organization (NGO) dedicated to making a lasting impact on society. We focus on seven key sectors: Education, Zero Hunger Drive, Water Conservation, Women Empowerment, Orphanage, Medical Aid, and Old-Age Homes.",
        items: [
          { data: { value: "15k+", label: "Impacted" } },
          { data: { value: "50+", label: "Projects" } },
          { data: { value: "12", label: "Cities" } },
        ],
        settings: {
          cards: [
            {
              title: "Our Institutional Trust",
              body: "Partnered with over 30 corporate entities to ensure transparency and high-impact delivery of every single rupee donated.",
              variant: "dark",
            },
            {
              title: "Transparency",
              body: "100% auditable funds allocation across all sectors.",
              icon: "verified",
            },
            {
              title: "Community",
              body: "Driven by 500+ dedicated volunteers nationwide.",
              icon: "groups",
            },
            {
              title: "Impact",
              body: "Measurable outcomes across 7 sectors with 100+ grassroots projects delivered.",
              icon: "monitoring",
            },
          ],
        },
      },
      {
        type: "projects",
        heading: "Our Projects",
        subheading: "Focusing our efforts where they are needed the most.",
        settings: { showAllLink: "/programs", viewAllLabel: "View All Projects" },
        items: PROJECTS.map((project) => ({ data: project, image: project.image })),
      },
      {
        type: "missionVision",
        heading: "Our Mission & Our Vision",
        image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246501/ashray/mission-bg.jpg",
        settings: { headingWhite: "Our Mission & ", headingAccent: "Our Vision" },
        items: [
          {
            data: {
              title: "Our Mission",
              body:
                "To create a Just, Equitable and Humane Society through holistic and sustainable interventions in the seven key sectors of social development.",
            },
          },
          {
            data: {
              title: "Our Vision",
              body:
                "To build a self-reliant society where every individual, regardless of their socio-economic status, has access to basic necessities and opportunities for a dignified life.",
            },
          },
        ],
      },
      {
        type: "involved",
        heading: "Get Involved",
        items: [
          {
            data: {
              title: "Become a Volunteer",
              body: "Lend your skills and time to make a tangible difference in the lives of many. We have opportunities in field work, administration, and digital support.",
              icon: "volunteer_activism",
              ctaLabel: "Become a Volunteer",
              ctaTo: "/volunteer",
              ctaIcon: "person_add",
            },
          },
          {
            data: {
              title: "Support Our Mission",
              body: "Your support helps us drive our largest projects and create lasting change in communities. Join us in making a difference.",
              icon: "handshake",
              ctaLabel: "Donate Now",
              ctaTo: "/donate",
              ctaIcon: "favorite",
            },
          },
          {
            data: {
              title: "Partner With Us",
              body: "Collaborate with us as a corporate partner, NGO, or institution to expand our reach and create a deeper, lasting social impact together.",
              icon: "diversity_3",
              ctaLabel: "Contact Us",
              ctaTo: "/contact",
              ctaIcon: "mail",
            },
          },
        ],
      },
      {
        type: "stories",
        heading: "Stories of Change",
        items: STORIES.map((story) => ({ data: story, image: story.image })),
      },
      {
        type: "testimonials",
        eyebrow: "Stories of impact",
        heading: "Voices of Hope",
        subheading:
          "Real people, real change — words from the community we serve and the hands that help us grow.",
        items: TESTIMONIALS.map((item) => ({ data: item })),
      },
      {
        type: "partners",
        heading: "Our Partners",
        subheading: "Trusted by organizations that believe in our mission.",
        items: PARTNER_LOGOS,
      },
      {
        type: "celebrities",
        heading: "Celebrity Voices",
        subheading: "Supporters who lend their voice to our cause.",
        items: [],
      },
    ],
  },

  {
    path: "/about",
    name: "About — Who We Are",
    nav_label: "Who We Are",
    seo_title: "About Ashray for Life Foundation",
    seo_description:
      "Founded in 2022 in Vadodara, Gujarat, AFLF works across seven sectors of social development with 100% transparency.",
    sections: [
      { type: "banner", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg", mobileImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246344/ashray/banner-mobile-photo.jpg", image_alt: "About Us" },
      {
        type: "hero",
        eyebrow: "About Us",
        heading: "Who We Are",
        subheading:
          "Ashray for Life Foundation (AFLF) — dedicated to holistic social service through seven key sectors of development.",
        settings: { centered: true },
      },
      {
        type: "richText",
        body:
          "Ashray for Life Foundation (AFLF), established in 2022 by Mr. Naresh Bhanushali in Vadodara, Gujarat, is a non-profit organization (NGO) dedicated to making a lasting impact on society. Our foundation focuses on seven key sectors: Education, Zero Hunger Drive, Water Conservation, Women Empowerment, Orphanage, Medical Aid, and Old-Age Homes.\n\nWe believe in taking \"Sampoorn Samaj Seva\" — holistic social service — and aim to bring meaningful change across all sections of society, from children to the elderly. The foundation proudly operates with 100% transparency, ensuring that every donation and resource is utilized efficiently and ethically for maximum societal benefit.",
      },
      {
        type: "cardsGrid",
        heading: "Our Seven Pillars",
        subheading: "Focusing our efforts where they are needed the most",
        items: SECTORS.map((sector) => ({ data: sector })),
      },
      {
        type: "missionVision",
        heading: "Our Mission & Our Vision",
        items: [
          {
            data: {
              title: "Our Mission",
              body:
                "To create a Just, Equitable and Humane Society through holistic and sustainable interventions in the seven key sectors of social development.",
            },
          },
          {
            data: {
              title: "Our Vision",
              body:
                "To build a self-reliant society where every individual, regardless of their socio-economic status, has access to basic necessities and opportunities for a dignified life.",
            },
          },
        ],
      },
      {
        type: "founder",
        eyebrow: "Founder",
        heading: "Mr. Naresh Bhanushali",
        body:
          "Shri Naresh Bhanushali, the founder of Ashray for Life Foundation (AFLF), is a passionate social worker from Vadodara, Gujarat. His vision is to create a self-sustaining and inclusive support system for the most vulnerable members of society.\n\nUnder his leadership, AFLF has grown from a vision into a movement that touches lives across all seven sectors of social impact.",
        image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246564/ashray/team/naresh-bhanushali.jpg",
        settings: { cta: { label: "Meet Our Team", to: "/about/management-team" } },
      },
    ],
  },

  {
    path: "/about/management-team",
    name: "Management Team",
    nav_label: "Management Team",
    seo_title: "Board of Trustees & Executive Committee",
    sections: [
      {
        type: "team",
        heading: "Board of Trustees / Executive Committee",
        subheading:
          "The following individuals constitute the Board of Trustees and Executive Committee, entrusted with the governance, administration, strategic planning, and smooth functioning of the Trust.",
        items: TEAM.map((member) => ({ data: member, image: member.image })),
      },
    ],
  },

  {
    path: "/about/legal-documents",
    name: "Legal Documents",
    nav_label: "Legal Documents",
    seo_title: "Legal Documents & Certificates",
    sections: [
      {
        type: "documents",
        heading: "Legal Documents",
        subheading: "Registrations, certificates and compliance documents, available to view or download.",
        items: DOCUMENTS.map((doc) => ({ data: doc })),
      },
    ],
  },

  {
    path: "/programs",
    name: "Programs",
    nav_label: "Programs",
    seo_title: "Our Programs",
    seo_description:
      "Education, women empowerment, zero hunger, clean water, orphan care, medical aid, old-age care and animal welfare.",
    sections: [
      { type: "banner", image: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246384/ashray/banner.jpg", mobileImage: "https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246344/ashray/banner-mobile-photo.jpg", image_alt: "Our Programs" },
      {
        type: "hero",
        eyebrow: "Our Initiatives",
        heading: "Our Programs",
        subheading:
          "We work tirelessly to transform lives through education, healthcare, community support, and sustainable development initiatives.",
        settings: { centered: true },
      },
      {
        type: "projects",
        heading: "Our Programs",
        settings: { layout: "grid" },
        items: PROJECTS.map((project) => ({ data: project, image: project.image })),
      },
    ],
  },

  ...PROGRAM_PAGES.map((program) => ({
    path: program.path,
    name: program.title,
    nav_label: program.title,
    seo_title: `${program.title} — Ashray for Life Foundation`,
    seo_description: program.description,
    sections: programSections(program),
  })),

  {
    path: "/gallery",
    name: "Gallery",
    nav_label: "Gallery",
    seo_title: "Gallery",
    sections: [
      { type: "hero", heading: "Gallery", settings: { centered: true, compact: true } },
      ...GALLERY_GROUPS.map((group) => ({
        type: "gallery",
        heading: group.title,
        settings: { variant: "page" },
        items: group.images.map((file) => ({
          data: { title: group.title },
          image: `${GALLERY_IMAGE_BASE}/${file}`,
        })),
      })),
    ],
  },

  {
    path: "/donate",
    name: "Donate",
    nav_label: "Donate",
    seo_title: "Donate — Support Our Mission",
    sections: [
      {
        type: "hero",
        heading: "Donate",
        subheading: "Your contribution powers every project we run.",
        settings: { centered: true, compact: true },
      },
      {
        type: "donation",
        heading: "Make a Donation",
        subheading: "Choose an amount or scan the QR code to give instantly.",
        settings: { presets: [500, 1000, 2500, 5000, 10000] },
      },
      {
        type: "richText",
        heading: "Bank Details",
        body:
          "You can donate directly via bank transfer using the details below.\n\nAccount Name: Ashray For Life Foundation\nBank: Axis Bank (Malad-West)\nAccount No: 923010009459428\nIFSC: UTIB0004707",
      },
    ],
  },

  {
    path: "/volunteer",
    name: "Volunteer",
    nav_label: "Volunteer",
    seo_title: "Volunteer With Us",
    sections: [
      {
        type: "hero",
        heading: "Volunteer With Us, Be the Change",
        subheading:
          "Give your time and skills to create measurable change in the communities we serve.",
        settings: { centered: true },
      },
      {
        type: "richText",
        heading: "Make a Difference",
        body:
          "Volunteers are the backbone of Ashray for Life Foundation. Whether you can help on the ground, behind a desk, or online, there is a place for you on our team.",
      },
      {
        type: "cardsGrid",
        heading: "Benefits of Volunteering",
        subheading: "More than service — a chance to grow while you give back.",
        items: [
          { data: { name: "Certificate of Service", icon: "badge", body: "Receive a recognized certificate for your contribution and hours served." } },
          { data: { name: "Community Impact", icon: "groups", body: "Be part of a passionate team making real, measurable change in society." } },
          { data: { name: "Skill Development", icon: "school", body: "Gain hands-on experience in social work, project management, and community outreach." } },
          { data: { name: "Networking", icon: "diversity_3", body: "Connect with like-minded individuals, corporates, and industry professionals." } },
          { data: { name: "Personal Fulfillment", icon: "favorite", body: "Experience the joy of giving back and making a difference in someone's life." } },
          { data: { name: "Growth Opportunities", icon: "trending_up", body: "Outstanding volunteers get opportunities for leadership roles and paid positions." } },
        ],
      },
      {
        type: "cardsGrid",
        heading: "Current Opportunities",
        subheading: "Find a role that fits your skills and schedule.",
        items: [
          { data: { name: "Field Volunteer", icon: "volunteer_activism", body: "Mumbai, Gujarat · Part-time. Work directly with communities on education, hunger relief and water conservation." } },
          { data: { name: "Administrative Support", icon: "description", body: "Remote / Mumbai · Flexible. Assist with documentation, data entry and coordination." } },
          { data: { name: "Digital & Social Media", icon: "share", body: "Remote · Flexible. Manage social media, create content and spread awareness." } },
          { data: { name: "Fundraising & Events", icon: "campaign", body: "Mumbai · Project-based. Organise fundraising events and build partnerships." } },
          { data: { name: "Teaching & Mentoring", icon: "school", body: "Mumbai · Part-time. Mentor children under Project Vidhyalay and women under Nari Tarang." } },
          { data: { name: "Medical Outreach", icon: "medical_services", body: "Mumbai, Thane · On-call. Assist with medical camps and health awareness drives." } },
        ],
      },
      {
        type: "form",
        heading: "Ready to Join?",
        subheading: "Tell us a little about yourself and we will be in touch.",
        settings: { formType: "volunteer", submitLabel: "Submit Application", fields: ["name", "email", "phone", "city", "availability", "message"] },
      },
    ],
  },

  {
    path: "/contact",
    name: "Contact",
    nav_label: "Contact",
    seo_title: "Contact Us",
    sections: [
      {
        type: "hero",
        eyebrow: "Get In Touch",
        heading: "Contact Us",
        subheading: "We'd love to hear from you. Get in touch with our team.",
        settings: { centered: true, compact: true },
      },
      { type: "contactInfo", heading: "Contact details" },
      {
        type: "form",
        heading: "Send Us a Message",
        settings: { formType: "contact", submitLabel: "Send Message", fields: ["name", "email", "subject", "message"] },
      },
    ],
  },

  {
    path: "/appeals/medical",
    name: "Medical Appeals",
    nav_label: "Medical Appeals",
    seo_title: "Active Medical Appeals",
    sections: [
      {
        type: "hero",
        eyebrow: "Appeals",
        heading: "Active Medical Appeals",
        subheading: "Support life-saving treatment for families who cannot afford it.",
        settings: { centered: true, compact: true },
      },
      {
        type: "richText",
        body:
          "Our medical appeals raise funds for urgent surgeries, critical care and life-saving treatment. Every contribution is tracked and reported to donors.",
      },
    ],
  },
];
