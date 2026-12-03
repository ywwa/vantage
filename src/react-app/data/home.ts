type About = { label: string; value: string };

type Experience = {
    role: string;
    company: string;
    location: string;
    period: string;
    points: string[];
};

export type Project = {
    name: string;
    tagline: string;
    description: string;
    images?: { desktop?: string; mobile?: string };
    stack: string[];
    year: string;
    links?: { live?: string; source?: string };
};

type Work = { title: string; text: string };
type SkillGroup = { title: string; items: string[] };

type CurrentWork = {
    title: string;
    description: string;
    points: string[];
    stack: string[];
    source: string;
};

type Content = {
    about: About[];
    qualities: string[];
    experience: Experience[];
    projects: Project[];
    current: CurrentWork[];
    work: Work[];
    skillGroups: SkillGroup[];
};

export default {
    about: [
        { label: "location", value: "Latvia · Remote" },
        { label: "specialization", value: "Backend & full-stack development" },
        { label: "languages", value: "TypeScript · Go · SQL" },
        { label: "focus", value: "APIs · data systems · infrastructure" },
        { label: "background", value: "Writing code since age 12" },
    ],

    qualities: [
        "Prioritize maintainability over quick fixes",
        "Take ownership from implementation to deployment",
        "Value clear communication and collaborative problem-solving",
    ],

    experience: [
        {
            role: "Full Stack Developer",
            company: "Rusticated LLC",
            location: "Remote",
            period: "2025 — 2026",
            points: [
                "Developed and maintained backend services and internal administration tools, supporting platform operations and evolving business requirements.",
                "Designed and integrated API-driven workflows, connecting third-party services with internal systems and improving data consistency.",
                "Investigated legacy codebases and production issues, identifying root causes and implementing fixes to improve reliability and maintainability.",
            ],
        },
        {
            role: "Software Developer",
            company: "GEINFOR",
            location: "L'Alcúdia, Spain",
            period: "2023",
            points: [
                "Developed and extended ERP functionality to support business processes and streamline operational workflows.",
                "Implemented and tested software changes, troubleshooting defects and performing regression checks to maintain application stability.",
                "Collaborated with an international development team, adapting to established workflows and contributing across different areas of the application.",
            ],
        },
        {
            role: "Junior Web Developer",
            company: "Files.fm SIA",
            location: "Riga, Latvia",
            period: "2022",
            points: [
                "Built a functional prototype of an internal employee time-tracking application, translating business requirements into working software.",
                "Developed and improved internal tools and user interfaces across multiple company applications.",
                "Integrated Google Cloud APIs to automate translation and localization workflows, reducing manual effort.",
            ],
        },
    ],

    projects: [
        {
            name: "Rusthub",
            tagline: "A connected platform for the Rust community",
            description:
                "A full-stack platform for a Rust game-server community, combining real-time server monitoring, interactive world maps, e-commerce, and community content. Features include authentication, shopping cart and checkout flows, live notifications, and editorial pages. Built with a TypeScript-first architecture, integrating external services and caching to deliver responsive experiences across desktop and mobile.",
            images: {
                desktop: "/projects/rusthub.webp",
                mobile: "/projects/rusthub-mobile.webp",
            },
            stack: [
                "Next.js",
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Base UI",
                "tRPC",
                "TanStack React Query",
                "Zod",
                "Redis",
                "Zustand",
                "MDX",
                "Server-Sent Events",
                "Bun",
            ],
            year: "2026",
            links: {
                live: "https://rusthub.net",
            },
        },
        {
            name: "vantage",
            tagline: "A personal portfolio",
            description:
                "A personal portfolio built with React and TypeScript, served from the edge on Cloudflare Workers with Hono handling the worker layer.",
            images: {
                desktop: "/projects/vantage.webp",
                mobile: "/projects/vantage-mobile.webp",
            },
            stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Hono", "Cloudflare Workers"],
            year: "2026",
            links: {
                live: "https://ywwa.cc",
                source: "https://github.com/ywwa/vantage",
            },
        },
    ],

    current: [
        {
            title: "Eoka.Relay",
            description:
                "A unified control plane for Rust game-server organizations, bringing server operations, moderation, telemetry, and staff workflows into one platform.",
            points: [
                "Designing tools that bring server operations, staff workflows, moderation, and investigations into one platform.",
                "Turning live server activity into useful monitoring, analytics, and operational insight.",
                "Building a secure and reliable foundation for organizations managing Rust game servers.",
            ],
            stack: ["Go", "TypeScript", "PostgreSQL", "Redis", "Docker"],
            source: "Closed source",
        },
    ],

    work: [
        {
            title: "Full-stack development",
            text: "End-to-end web applications, from responsive interfaces to backend services, with an emphasis on type safety and maintainable architecture.",
        },
        {
            title: "Backend systems & integrations",
            text: "Well-structured APIs, database-backed services, and third-party integrations designed for reliable data exchange and predictable behavior.",
        },
        {
            title: "System reliability & maintenance",
            text: "Debugging complex issues, modernizing legacy code, and improving application stability through testing and thoughtful engineering.",
        },
    ],

    skillGroups: [
        {
            title: "Languages",
            items: ["TypeScript", "JavaScript", "Go", "PHP", "Python", "SQL", "Lua", "C#", "Java"],
        },
        {
            title: "Frontend",
            items: ["React", "Next.js", "Astro", "SolidJS", "Tailwind CSS", "TanStack"],
        },
        {
            title: "Backend",
            items: [
                "Node.js",
                "Hono",
                "Chi",
                "Gin",
                "REST APIs",
                "WebSockets",
                "GORM",
                "Drizzle ORM",
                "API Design",
                "Authentication & Authorization",
            ],
        },
        {
            title: "Data & Infrastructure",
            items: [
                "PostgreSQL",
                "Redis",
                "SQLite",
                "ClickHouse",
                "Docker",
                "Docker Compose",
                "Linux",
                "Dokploy",
                "Cloudflare",
                "CI/CD",
            ],
        },
    ],
} satisfies Content;
