import { Section, SectionHeading } from "@/components/ui/section";
import { Skill } from "@/components/ui/skill";
import home from "@/data/home";
import { techIcons } from "@/data/tech-icons";

export default function Current() {
    return (
        <Section id="current">
            <SectionHeading
                title="Currently building"
                accent="in progress"
            />

            <div className="mt-8">
                {home.current.map((project) => (
                    <article
                        key={project.title}
                        className="grid gap-8 py-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12"
                    >
                        <div className="flex flex-col justify-between gap-10">
                            <div>
                                <h3 className="font-heading text-foreground text-3xl font-semibold tracking-tight 2xl:text-4xl">
                                    {project.title}
                                </h3>
                                <p className="text-muted-foreground mt-4 max-w-md leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            <p className="text-muted-foreground font-mono text-xs uppercase">
                                {project.source}
                            </p>
                        </div>

                        <div>
                            <div className="mt-5 space-y-1">
                                {project.points.map((point, index) => (
                                    <div
                                        key={point}
                                        className="flex gap-4 py-2"
                                    >
                                        <span className="text-primary/70 font-mono text-xs">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {point}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
                                <span className="text-muted-foreground/70 font-mono text-[11px] tracking-widest uppercase">
                                    Stack
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.stack.map((tech) => (
                                        <Skill
                                            key={tech}
                                            icon={techIcons[tech]}
                                            label={tech}
                                            size="sm"
                                            variant="ghost"
                                        />
                                    ))}
                                </div>
                            </div>

                            <p className="text-muted-foreground/60 mt-5 font-mono text-[11px] tracking-wide">
                                DEMO? SOMEDAY&trade;!
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
