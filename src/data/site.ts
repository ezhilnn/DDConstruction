export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dndconstruction.com";
export const withBasePath = (path: string) =>
  `${basePath}${path.startsWith("/") ? path : `/${path}`}`;

export const site = {
  name: "D&D Construction & Property Management",
  short: "D&D Construction",
  email: "info@dndconstruction.com",
  phone: "+919159913330",
  phoneDisplay: "+91 915 991 3330",
  additionalPhones: [
    { number: "7548884292", display: "+91 75488 84292" },
    { number: "9840183330", display: "+91 98401 83330" },
  ],
  gstin: "33FFKPP8261Q1ZI",
  developer: {
    name: "Ezhilan",
    email: "ezhilan.dev.4@gmail.com",
    portfolio: "https://ezhilan-portfolio.netlify.app/",
    linkedin: "https://www.linkedin.com/in/ezhilan-nagarajan",
  },
  whatsapp: "919159913330",
  areas: [
    "Chennai",
    "Kodaikanal",
    "Coimbatore",
    "Theni",
    "Madurai",
    "Tirunelveli",
  ],
};
export const services = [
  {
    title: "Construction & Development",
    slug: "construction-development",
    intro:
      "Residential and commercial construction focused on quality workmanship, coordinated execution, and long-term value.",
    detail:
      "From individual homes, villas, apartments, and commercial spaces to renovation, extensions, and finishing works, every stage is planned and coordinated with care—from foundations through handover.",
  },
  {
    title: "Architecture & Planning",
    slug: "architecture-planning",
    intro:
      "Thoughtful plans that turn your brief, site and priorities into a clear direction.",
    detail:
      "We bring the early decisions together: understanding the site, shaping a plan around how you want to use the space and coordinating the design steps that move a project toward construction.",
  },
  {
    title: "Construction",
    slug: "construction",
    intro:
      "Residential construction, carefully coordinated from the ground up.",
    detail:
      "From site preparation and structure to finishes and handover, construction is managed as a connected process with clear stages and attention to the details that make a home work.",
  },
  {
    title: "Structural Design & Engineering",
    slug: "structural-engineering",
    intro:
      "Structural engineering solutions planned around safety, stability, site conditions, and the intended use of each building.",
    detail:
      "Structural support can include analysis and design coordination, RCC design, foundations, beams, columns, slabs, structural drawings, and engineering coordination based on project requirements and applicable standards.",
  },
  {
    title: "Interior Design",
    slug: "interior-design",
    intro: "Material, light and function considered as part of the whole home.",
    detail:
      "Interior decisions are developed alongside the architecture, helping spaces feel coherent and practical. D&D’s partnered Danish Design Studio provides bespoke interior design services.",
  },
  {
    title: "Property Management",
    slug: "property-management",
    intro: "Ongoing care and practical support for your property.",
    detail:
      "Property management helps owners coordinate upkeep and day-to-day property needs. Discuss the property and support you need with the team.",
  },
  {
    title: "Real Estate & Property Consultancy",
    slug: "real-estate-consultancy",
    intro:
      "Practical guidance for property development, site feasibility, and real estate decisions.",
    detail:
      "We help clients clarify development objectives and explore property-related opportunities through project feasibility support, development planning, and real estate project coordination.",
  },
  {
    title: "Approvals & Documentation Support",
    slug: "approvals-documentation",
    intro:
      "Guidance and coordination for project documentation and approval requirements.",
    detail:
      "Support may include building plan documentation, planning-related documents, and coordination with relevant professionals and authorities. Approvals and permissions remain subject to applicable regulations and the concerned authorities.",
  },
];
export const projects = [
  {
    slug: "palm-grove-residence",
    title: "Palm Grove Residence",
    place: "Vadavalli, Coimbatore",
    type: "Residential",
    cover: "/images/palm-grove-front-01.jpeg",
    images: [
      "/images/palm-grove-front-01.jpeg",
      "/images/palm-grove-front-02.jpeg",
    ],
    captions: ["Exterior view at dusk", "Front elevation"],
  },
  {
    slug: "jijin-house",
    title: "Jijin’s House",
    place: "Ambattur, Chennai",
    type: "Residential",
    cover: "/images/jijin-modern-home.jpeg",
    images: [
      "/images/jijin-modern-home.jpeg",
      "/images/jijin-interior-stair.jpeg",
      "/images/jijin-living-room.jpeg",
      "/images/jijin-build-progress.jpeg",
      "/images/jijin-kitchen.jpeg",
    ],
    captions: [
      "Exterior",
      "Stair detail",
      "Living room",
      "Construction progress",
      "Kitchen",
    ],
  },
  {
    slug: "nandhanvan-estate",
    title: "Nandhanvan Estate",
    place: "Kodaikanal",
    type: "Residential",
    cover: "/images/nandavan-estate-exterior.jpeg",
    images: [
      "/images/nandavan-estate-exterior.jpeg",
      "/images/nandavan-estate-garden.jpeg",
      "/images/nandavan-estate-living.jpeg",
      "/images/nandavan-estate-stair.jpeg",
      "/images/nandavan-estate-bedroom.jpeg",
      "/images/nandavan-estate-kitchen.jpeg",
    ],
    captions: [
      "Exterior",
      "Garden approach",
      "Living room",
      "Stair detail",
      "Bedroom",
      "Kitchen",
    ],
  },
];
export const processSteps = [
  [
    "01",
    "First conversation",
    "We hear what you have in mind, what matters most and what questions you need answered.",
    "A clear brief, initial priorities and a shared understanding of the next steps.",
  ],
  [
    "02",
    "Site understanding",
    "We learn about the site, location, access and practical conditions that shape the project.",
    "Site review and the key information needed for planning.",
  ],
  [
    "03",
    "Concept & planning",
    "The brief becomes an initial design direction, with layout and planning decisions discussed together.",
    "A considered concept and a clearer project scope.",
  ],
  [
    "04",
    "Approvals & coordination",
    "Required permissions and project coordination are planned for the site and work involved.",
    "An approvals path and coordinated preparation before work begins.",
  ],
  [
    "05",
    "Building the work",
    "Construction advances through planned site stages, with decisions and progress communicated.",
    "Site preparation, foundation, structure and coordinated construction.",
  ],
  [
    "06",
    "Finishes & review",
    "Finishes are brought together and the completed work is reviewed carefully.",
    "Final detailing, quality review and preparation for handover.",
  ],
  [
    "07",
    "Handover & care",
    "We walk through the completed space and discuss any ongoing property support.",
    "A considered handover and a point of contact for what comes next.",
  ],
];
export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
export const mailLink = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
