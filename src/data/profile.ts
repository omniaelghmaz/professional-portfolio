export const profile = {
  name: "Dr. Omnia Mohamed Kamel ElGhmaz",
  shortName: "Dr. Omnia ElGhmaz",
  title: "Dermatologist | Dermatology & Venereology",
  subtitle:
    "Clinical dermatology, venereology, aesthetic dermatology, patient-centered care, and practical hospital-based experience.",
  workplace: {
    name: "Ahmed Maher Teaching Hospital",
    location: "Cairo, Egypt",
    department: "Dermatology and Venereology Department",
  },
  education: {
    institution: "Faculty of Medicine, Al-Azhar University",
    degree: "MBBCh / Bachelor of Medicine and Surgery",
    location: "Egypt",
    year: "2021",
  },
  contact: {
    email: "omniaelghmaz97@gmail.com",
    phone: "+201271524439",
    location: "Cairo, Egypt",
    cvUrl: "/cv/dr-omnia-elghmaz-cv.pdf",
    cvFileName: "Dr_Omnia_ElGhmaz_CV.pdf",
  },
  seo: {
    title: "Dr. Omnia Mohamed Kamel ElGhmaz | Dermatologist in Cairo",
    description:
      "Professional dermatology portfolio for Dr. Omnia Mohamed Kamel ElGhmaz, Dermatology and Venereology Department, Ahmed Maher Teaching Hospital, Cairo.",
    keywords: [
      "Dermatologist Cairo",
      "Dr Omnia Mohamed Kamel ElGhmaz",
      "Dermatology",
      "Venereology",
      "Ahmed Maher Teaching Hospital",
      "Al-Azhar University",
      "Cosmetic Dermatology",
    ],
    url: "https://omnia-portfolio.vercel.app",
  },
  about: {
    paragraphs: [
      "Dr. Omnia Mohamed Kamel ElGhmaz is a dedicated dermatologist working in the Dermatology and Venereology Department at Ahmed Maher Teaching Hospital in Cairo. She graduated from the Faculty of Medicine, Al-Azhar University, and has developed strong practical clinical exposure through hospital-based dermatology practice.",
      "She is known for excellent communication skills, patient-centered care, attention to detail, and a strong practical approach to diagnosis, treatment planning, and follow-up. Her clinical work reflects a commitment to ethical practice, professional documentation, and respectful patient counseling.",
      "Dr. Omnia brings a calm, confident presence to clinical settings and is motivated to grow within dermatology clinics, hospitals, and aesthetic medical centers where quality care and professional standards matter.",
    ],
  },
  highlights: [
    {
      title: "Dermatology & Venereology",
      description:
        "Hands-on clinical exposure across common dermatological and venereological conditions within a teaching hospital setting.",
      icon: "stethoscope" as const,
    },
    {
      title: "Hospital-Based Experience",
      description:
        "Practical experience in patient assessment, diagnosis, management, and follow-up under established hospital protocols.",
      icon: "building2" as const,
    },
    {
      title: "Patient Communication",
      description:
        "Strong counseling skills with a focus on clear explanation, empathy, and patient education.",
      icon: "message-circle" as const,
    },
    {
      title: "Diagnosis & Management",
      description:
        "Structured approach to evaluating and managing common skin conditions with attention to detail.",
      icon: "clipboard-list" as const,
    },
    {
      title: "Aesthetic Dermatology Interest",
      description:
        "Growing interest in cosmetic and aesthetic dermatology with emphasis on safe, ethical, natural-looking care.",
      icon: "sparkles" as const,
    },
    {
      title: "Professional Ethics",
      description:
        "Committed to medical ethics, patient confidentiality, and responsible clinical documentation.",
      icon: "shield-check" as const,
    },
  ],
  experience: {
    role: "Dermatology and Venereology Department",
    organization: "Ahmed Maher Teaching Hospital",
    location: "Cairo, Egypt",
    period: "Present",
    responsibilities: [
      "Clinical assessment of dermatology patients",
      "Diagnosis and management of common skin diseases",
      "Patient counseling and follow-up",
      "Supporting clinical procedures under hospital protocols",
      "Working with senior doctors and multidisciplinary teams",
      "Maintaining professional medical documentation",
      "Applying privacy, ethics, and patient confidentiality standards",
    ],
  },
  clinicalInterests: [
    "Acne and acne scar management",
    "Eczema and dermatitis",
    "Psoriasis",
    "Fungal skin infections",
    "Hair and scalp disorders",
    "Pigmentation disorders",
    "Urticaria and allergic skin conditions",
    "Venereology",
    "Cosmetic dermatology",
    "Laser and aesthetic dermatology",
    "Skin rejuvenation",
    "Patient skincare education",
  ],
  clinicalSkills: [
    "Dermatological patient assessment",
    "Skin disease diagnosis",
    "Case documentation",
    "Treatment planning",
    "Follow-up care",
    "Patient counseling",
    "Dermatological procedure assistance",
    "Infection control awareness",
  ],
  professionalSkills: [
    "Excellent communication",
    "Patient-centered approach",
    "Empathy and professionalism",
    "Practical clinical mindset",
    "Attention to detail",
    "Team collaboration",
    "Time management",
    "Commitment to continuous learning",
  ],
  careerVision: {
    title: "Career Vision",
    paragraphs: [
      "Dr. Omnia aims to grow as a dermatologist by combining strong clinical dermatology foundations with ethical aesthetic practice, continuous learning, and high-quality patient communication.",
      "She is committed to delivering care that is medically responsible, aesthetically thoughtful, and grounded in professional ethics — building a reputation for trust, precision, and patient respect.",
    ],
    cta: "Open to professional opportunities in dermatology clinics, hospitals, and aesthetic medical centers.",
  },
  contactNote:
    "Professional inquiries and career opportunities are welcome.",
  footer: {
    tagline: "Professional dermatology portfolio",
  },
  navSections: [
    { id: "about", label: "About" },
    { id: "highlights", label: "Highlights" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "interests", label: "Clinical Interests" },
    { id: "skills", label: "Skills" },
    { id: "vision", label: "Career Vision" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type Profile = typeof profile;
