import { Section, SectionHeading } from "@/components/ui/section";
import home from "@/data/home";
import { formatIndex } from "@/lib/format-index";

export default function Work() {
    return (
        <Section id="work">
            <SectionHeading
                title="What I do"
                accent="my craft"
            />

            <div className="border-border/60 bg-border/60 mt-6 grid gap-px border sm:grid-cols-3">
                {home.work.map(({ title, text }, index) => (
                    <div
                        key={title}
                        className="bg-background hover:bg-card group flex flex-col p-6 transition-colors"
                    >
                        <span className="text-primary/60 font-mono text-xs">
                            {formatIndex(index)}
                        </span>
                        <h3 className="text-foreground group-hover:text-primary mt-4 font-medium transition-colors">
                            {title}
                        </h3>
                        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{text}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}
