import { Section, SectionHeading } from "@/components/ui/section";
import { Skill } from "@/components/ui/skill";
import home from "@/data/home";
import { techIcons } from "@/data/tech-icons";

export default function Skills() {
    return (
        <Section id="skills">
            <SectionHeading
                title="Skills"
                accent="a few favorites"
            />

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {home.skillGroups.map((group) => (
                    <div key={group.title}>
                        <h3 className="text-primary/70 font-mono text-xs tracking-widest uppercase">
                            {group.title}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {group.items.map((skill) => (
                                <Skill
                                    key={skill}
                                    icon={techIcons[skill]}
                                    label={skill}
                                    size="sm"
                                    variant="ghost"
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
