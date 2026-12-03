import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";

import resume from "@/data/resume";

const PAGE = {
    width: 595.28,
    height: 841.89,
    margin: 48,
    bottom: 48,
    headerBottom: 135,
};

const SPACING = {
    sectionTop: 18,
    sectionBottom: 12,
    sectionTitleBottom: 6,
    entryBottom: 16,
    entryHeadingBottom: 3,
    entryMetaBottom: 6,
    bulletBottom: 3,
    paragraphBottom: 12,
    lineHeight: 1.4,
};

const FONT_SIZE = {
    name: 25,
    headline: 12,
    section: 9,
    body: 9,
    summary: 10,
    entryTitle: 11,
    metadata: 8.5,
};

const COLORS = {
    ink: rgb(0.1, 0.1, 0.1),
    muted: rgb(0.42, 0.42, 0.42),
    accent: rgb(0, 0, 0),
    rule: rgb(0.84, 0.84, 0.84),
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Fonts = {
    regular: PDFFont;
    bold: PDFFont;
};

type TextOptions = {
    bold?: boolean;
    color?: typeof COLORS.ink;
    x?: number;
    width?: number;
    gap?: number;
};

type RowOptions = {
    bold?: boolean;
    color?: typeof COLORS.ink;
    rightColor?: typeof COLORS.muted;
    gap?: number;
};

const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;
const LINE_HEIGHT = (size: number) => size * SPACING.lineHeight;

// function formatPhone(phone: string): string {
//     if (!phone) return "";
//
//     const digits = phone.replace(/\D/g, "");
//
//     return digits.length === 8 ? `+371 ${digits}` : phone;
// }

function formatDatePart(value: string): string {
    const date = value.trim();

    if (!date) return date;

    if (/^(present|current|now|ongoing)$/i.test(date)) {
        return "Present";
    }

    const yearMonth = date.match(/^(\d{4})-(\d{1,2})$/);

    if (yearMonth) {
        const month = Number(yearMonth[2]) - 1;

        if (MONTHS[month]) {
            return `${MONTHS[month]} ${yearMonth[1]}`;
        }
    }

    const monthYear = date.match(/^(\d{1,2})[./](\d{4})$/);

    if (monthYear) {
        const month = Number(monthYear[1]) - 1;

        if (MONTHS[month]) {
            return `${MONTHS[month]} ${monthYear[2]}`;
        }
    }

    return date;
}

function formatPeriod(period: string): string {
    if (!period) return "";

    const parts = period.split(/\s*[-–—]\s*/);

    if (parts.length !== 2) return period;

    return `${formatDatePart(parts[0])} – ${formatDatePart(parts[1])}`;
}

async function loadFonts(pdf: PDFDocument): Promise<Fonts> {
    const [regularResponse, boldResponse] = await Promise.all([
        fetch("https://pdf-lib.js.org/assets/ubuntu/Ubuntu-R.ttf"),
        fetch("https://pdf-lib.js.org/assets/ubuntu/Ubuntu-B.ttf"),
    ]);

    if (!regularResponse.ok || !boldResponse.ok) {
        throw new Error("Failed to load PDF fonts.");
    }

    const [regularBytes, boldBytes] = await Promise.all([
        regularResponse.arrayBuffer(),
        boldResponse.arrayBuffer(),
    ]);

    const [regular, bold] = await Promise.all([
        pdf.embedFont(regularBytes, { subset: true }),
        pdf.embedFont(boldBytes, { subset: true }),
    ]);

    return { regular, bold };
}

function createLayout(pdf: PDFDocument, fonts: Fonts) {
    let page: PDFPage = pdf.addPage([PAGE.width, PAGE.height]);
    let y = PAGE.height - PAGE.margin;

    function newPage() {
        page = pdf.addPage([PAGE.width, PAGE.height]);
        y = PAGE.height - PAGE.margin;
    }

    function ensureSpace(height: number) {
        if (y - height < PAGE.bottom) {
            newPage();
        }
    }

    function addText(value: string, size: number, options: TextOptions = {}) {
        if (!value) return;

        const font = options.bold ? fonts.bold : fonts.regular;
        const color = options.color ?? COLORS.ink;
        const x = options.x ?? PAGE.margin;
        const width = options.width ?? CONTENT_WIDTH;

        const words = value.trim().split(/\s+/);
        const lines: string[] = [];

        let line = "";

        for (const word of words) {
            const candidate = line ? `${line} ${word}` : word;

            if (line && font.widthOfTextAtSize(candidate, size) > width) {
                lines.push(line);
                line = word;
            } else {
                line = candidate;
            }
        }

        if (line) lines.push(line);

        const lineHeight = LINE_HEIGHT(size);
        const totalHeight = lines.length * lineHeight;

        ensureSpace(totalHeight);

        for (const text of lines) {
            page.drawText(text, {
                x,
                y,
                size,
                font,
                color,
            });

            y -= lineHeight;
        }

        y -= options.gap ?? 0;
    }

    function addSplitRow(left: string, right: string, size: number, options: RowOptions = {}) {
        const leftFont = options.bold ? fonts.bold : fonts.regular;
        const rightFont = fonts.regular;

        const leftWidth = leftFont.widthOfTextAtSize(left, size);
        const rightWidth = right ? rightFont.widthOfTextAtSize(right, size) : 0;

        const gap = 16;
        const lineHeight = LINE_HEIGHT(size);

        if (leftWidth + rightWidth + gap > CONTENT_WIDTH) {
            addText(left, size, {
                bold: options.bold,
                color: options.color,
                gap: 2,
            });

            if (right) {
                addText(right, size - 0.5, {
                    color: options.rightColor,
                    gap: options.gap,
                });
            }

            return;
        }

        ensureSpace(lineHeight);

        page.drawText(left, {
            x: PAGE.margin,
            y,
            size,
            font: leftFont,
            color: options.color ?? COLORS.ink,
        });

        if (right) {
            page.drawText(right, {
                x: PAGE.width - PAGE.margin - rightWidth,
                y,
                size,
                font: rightFont,
                color: options.rightColor ?? COLORS.muted,
            });
        }

        y -= lineHeight + (options.gap ?? 0);
    }

    function addSection(title: string) {
        ensureSpace(45);

        y -= SPACING.sectionTop;

        addText(title.toUpperCase(), FONT_SIZE.section, {
            bold: true,
            color: COLORS.accent,
            gap: SPACING.sectionTitleBottom,
        });

        page.drawLine({
            start: {
                x: PAGE.margin,
                y: y + 2,
            },
            end: {
                x: PAGE.width - PAGE.margin,
                y: y + 2,
            },
            thickness: 0.6,
            color: COLORS.rule,
        });

        y -= SPACING.sectionBottom;
    }

    function addBullet(value: string) {
        addText(`• ${value}`, FONT_SIZE.body, {
            x: PAGE.margin + 8,
            width: CONTENT_WIDTH - 8,
            gap: SPACING.bulletBottom,
        });
    }

    function addEntryGap() {
        y -= SPACING.entryBottom;
    }

    return {
        get page() {
            return page;
        },
        get y() {
            return y;
        },
        set y(value: number) {
            y = value;
        },
        newPage,
        ensureSpace,
        addText,
        addSplitRow,
        addSection,
        addBullet,
        addEntryGap,
    };
}

function drawHeader(page: PDFPage, fonts: Fonts) {
    const { contact } = resume;

    page.drawText(contact.name, {
        x: PAGE.margin,
        y: PAGE.height - PAGE.margin,
        size: FONT_SIZE.name,
        font: fonts.bold,
        color: COLORS.ink,
    });

    page.drawText(contact.headline, {
        x: PAGE.margin,
        y: PAGE.height - PAGE.margin - 27,
        size: FONT_SIZE.headline,
        font: fonts.regular,
        color: COLORS.muted,
    });

    const links = [
        contact.location,
        contact.email,
        // formatPhone(contact.phone),
        contact.website?.replace(/^https?:\/\//, ""),
        contact.github?.replace(/^https?:\/\//, ""),
        contact.linkedin?.replace(/^https?:\/\//, ""),
    ]
        .filter(Boolean)
        .join("  |  ");

    if (links) {
        page.drawText(links, {
            x: PAGE.margin,
            y: PAGE.height - PAGE.margin - 49,
            size: FONT_SIZE.metadata,
            font: fonts.regular,
            color: COLORS.muted,
        });
    }
}

function drawProfile(layout: ReturnType<typeof createLayout>) {
    // layout.addSection("Profile");

    layout.addText(resume.summary, FONT_SIZE.summary, {
        color: COLORS.muted,
        gap: SPACING.paragraphBottom,
    });
}

function drawExperience(layout: ReturnType<typeof createLayout>) {
    if (!resume.experience?.length) return;

    layout.addSection("Experience");

    for (const job of resume.experience) {
        layout.addText(`${job.role}  |  ${job.company}`, FONT_SIZE.entryTitle, {
            bold: true,
            gap: SPACING.entryHeadingBottom,
        });

        layout.addText(`${job.location}  |  ${formatPeriod(job.period)}`, FONT_SIZE.metadata, {
            color: COLORS.muted,
            gap: SPACING.entryMetaBottom,
        });

        for (const point of job.points ?? []) {
            layout.addBullet(point);
        }

        layout.addEntryGap();
    }
}

function drawEducation(layout: ReturnType<typeof createLayout>) {
    if (!resume.education?.length) return;

    layout.addSection("Education");

    for (const education of resume.education) {
        const qualification = education.speciality
            ? `${education.qualification}  ·  ${education.speciality}`
            : education.qualification;

        layout.addSplitRow(qualification, formatPeriod(education.period), FONT_SIZE.summary, {
            bold: true,
            gap: SPACING.entryHeadingBottom,
        });

        const institution = education.location
            ? `${education.institution}, ${education.location}`
            : education.institution;

        layout.addText(institution, FONT_SIZE.body, {
            gap: SPACING.entryBottom,
        });
    }
}

function drawLanguages(layout: ReturnType<typeof createLayout>, fonts: Fonts) {
    if (!resume.languages?.length) return;

    layout.addSection("Languages");

    const size = FONT_SIZE.body;
    const gap = 24;
    const font = fonts.regular;
    const maxX = PAGE.width - PAGE.margin;
    const lineHeight = LINE_HEIGHT(size);

    let x = PAGE.margin;

    layout.ensureSpace(lineHeight);

    for (const language of resume.languages) {
        const value = `${language.language}: ${language.level}`;
        const textWidth = font.widthOfTextAtSize(value, size);

        if (x + textWidth > maxX) {
            layout.y -= lineHeight;
            layout.ensureSpace(lineHeight);
            x = PAGE.margin;
        }

        layout.page.drawText(value, {
            x,
            y: layout.y,
            size,
            font,
            color: COLORS.ink,
        });

        x += textWidth + gap;
    }

    layout.y -= lineHeight + SPACING.entryBottom;
}

function drawSkills(layout: ReturnType<typeof createLayout>) {
    if (!resume.skills?.length) return;

    layout.addSection("Technical Skills");

    for (const group of resume.skills) {
        layout.addText(`${group.title}: ${group.items.join(", ")}`, FONT_SIZE.body, {
            gap: SPACING.entryHeadingBottom,
        });
    }

    layout.y -= SPACING.entryBottom;
}

function drawCertifications(layout: ReturnType<typeof createLayout>) {
    if (!resume.certifications?.length) return;

    layout.addSection("Certifications");

    for (const certification of resume.certifications) {
        layout.addText(
            `${certification.name}  |  ${certification.issuer} (${certification.year})`,
            FONT_SIZE.body,
            {
                gap: SPACING.entryBottom,
            },
        );
    }
}

function drawProjects(layout: ReturnType<typeof createLayout>) {
    if (!resume.projects?.length) return;

    layout.addSection("Selected Projects");

    for (const project of resume.projects) {
        layout.addText(`${project.name}  |  ${project.tagline}`, FONT_SIZE.summary, {
            bold: true,
            gap: SPACING.entryHeadingBottom,
        });

        const links = Object.values(project.links ?? {})
            .map((link) => link.replace(/^https?:\/\//, ""))
            .join("  |  ");

        layout.addText(
            `Stack: ${project.stack.join(", ")}${links ? `  |  ${links}` : ""}`,
            FONT_SIZE.metadata,
            {
                color: COLORS.muted,
                gap: SPACING.entryBottom,
            },
        );
    }
}

function downloadPdf(bytes: Uint8Array) {
    const buffer = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(buffer).set(bytes);

    const blob = new Blob([buffer], {
        type: "application/pdf",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "gabriels-kukutis-resume.pdf";
    link.click();

    URL.revokeObjectURL(url);
}

export async function downloadResumePdf() {
    try {
        const pdf = await PDFDocument.create();

        pdf.registerFontkit(fontkit);

        const fonts = await loadFonts(pdf);

        const layout = createLayout(pdf, fonts);

        drawHeader(layout.page, fonts);

        layout.y = PAGE.height - PAGE.headerBottom;

        drawProfile(layout);
        drawExperience(layout);
        drawEducation(layout);
        drawLanguages(layout, fonts);
        drawSkills(layout);
        drawCertifications(layout);
        drawProjects(layout);

        pdf.setTitle(`CV – ${resume.contact.name}`);
        pdf.setAuthor(resume.contact.name);
        pdf.setSubject("Curriculum Vitae");
        pdf.setCreator("pdf-lib");
        pdf.setProducer("pdf-lib");

        const bytes = await pdf.save();

        downloadPdf(new Uint8Array(bytes));
    } catch (error) {
        console.error("Error generating PDF:", error);
    }
}
