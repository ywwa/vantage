type Link = { id: string; num: string; label: string; to: string };
type Content = { links: Link[] };

export default {
    links: [
        { id: "projects", num: "01", label: "Projects", to: "/#projects" },
        { id: "current", num: "02", label: "Now", to: "/#current" },
        { id: "work", num: "03", label: "Work", to: "/#work" },
        { id: "about", num: "04", label: "About", to: "/#about" },
        { id: "contact", num: "05", label: "Contact", to: "/#contact" },
    ],
} satisfies Content;
