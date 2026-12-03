import home from "@/data/home";

type Education = {
    institution: string;
    qualification: string;
    speciality?: string;
    period: string;
    location: string;
};

type Project = {
    name: string;
    tagline: string;
    stack: string[];
    links?: { live?: string; source?: string };
};

type Certification = { name: string; issuer: string; year: string };

const education: Education[] = [
    {
        institution: "Alojas Ausekļa vidusskola",
        qualification: "General basic education",
        period: "2015 - 2019",
        location: "Latvia, Aloja",
    },
    {
        institution: "PIKC Valmieras Tehnikums",
        qualification: "General professional education",
        speciality: "Programming technician",
        period: "2019 - 2023",
        location: "Latvia, Valmiera",
    },
];

const certifications: Certification[] = [
    // { name: "", issuer: "", year: "" },
];

const projects: Project[] = [
    // { name: "", tagline: "", stack: [""], links: { live: "", source: "" } },
];

/**
 * Resume-specific content lives here so the downloadable document can be updated without changing
 * the portfolio presentation
 */
const resume = {
    contact: {
        name: "Gabriels Kukutis",
        headline: "Full-stack developer",
        location: "Latvia · Remote",
        email: "contact@ywwa.cc",
        phone: null,
        website: "https://ywwa.cc",
        github: "https://github.com/ywwa",
        linkedin: "https://linkedin.com/in/gabriels-kukutis",
    },
    summary:
        "Full-stack developer experienced in building web applications and backend systems with TypeScript, Go, PHP, Python, and SQL. Strong problem-solving mindset, treating bugs as problems to eliminate rather than features to accommodate, with a focus on sound architecture, code quality, and long-term maintainability.",
    experience: home.experience,
    skills: home.skillGroups,
    projects,
    education,
    certifications,
    languages: [
        { language: "Latvian", level: "Native" },
        { language: "English", level: "C1" },
        { language: "Russian", level: "C2" },
    ],
} as const;

export default resume;
