import { Download, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { mailto } from "@/data/contact";
import { downloadResumePdf } from "@/lib/resume-pdf";

export default function Contact() {
    return (
        <Section
            id="contact"
            containerClassName="flex flex-col items-center gap-6 text-center"
        >
            <h2 className="font-heading text-foreground max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl 2xl:text-5xl">
                Let's build{" "}
                <span className="whitespace-nowrap">
                    <span className="font-hand text-primary text-[2rem] leading-none sm:text-5xl 2xl:text-6xl">
                        something
                    </span>{" "}
                    together
                </span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
                I'm open to new projects, collaborations, and opportunities of all kinds — feel free
                to reach out.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                    size="lg"
                    render={<a href={mailto} />}
                >
                    <Mail />
                    Email me
                </Button>
                <Button
                    size="lg"
                    variant="outline"
                    onClick={downloadResumePdf}
                >
                    <Download />
                    Download CV
                </Button>
            </div>
        </Section>
    );
}
