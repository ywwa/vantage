import { useLenis } from "lenis/react";
import { ArrowDown, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import type React from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { socials } from "@/data/socials";
import { scrollToSection } from "@/lib/scroll";

import { WindowFrame } from "../ui/window-frame";

export default function Hero() {
    const lenis = useLenis();
    const windowFrameRef = useRef<HTMLDivElement>(null);

    const onClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        scrollToSection(lenis, "projects");
    };

    useEffect(() => {
        const resetWindowPointer = () => {
            if (windowFrameRef.current) {
                windowFrameRef.current.style.transform = "translate(0, 0)";
            }
        };

        const onWindowPointerMove = (event: PointerEvent) => {
            if (
                event.pointerType !== "mouse" ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
                !windowFrameRef.current
            ) {
                return;
            }

            const x = event.clientX / window.innerWidth - 0.5;
            const y = event.clientY / window.innerHeight - 0.5;
            const offsetX = Math.round(x * 8);
            const offsetY = Math.round(y * 8);

            windowFrameRef.current.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        };

        const onWindowPointerOut = (event: PointerEvent) => {
            if (event.relatedTarget === null) {
                resetWindowPointer();
            }
        };

        window.addEventListener("pointermove", onWindowPointerMove);
        window.addEventListener("pointerout", onWindowPointerOut);
        window.addEventListener("blur", resetWindowPointer);

        return () => {
            window.removeEventListener("pointermove", onWindowPointerMove);
            window.removeEventListener("pointerout", onWindowPointerOut);
            window.removeEventListener("blur", resetWindowPointer);
        };
    }, []);

    return (
        <section className="mx-auto grid w-full max-w-5xl items-center gap-10 px-6 pt-24 pb-16 lg:grid-cols-2 lg:gap-14 2xl:max-w-7xl 2xl:gap-20 2xl:px-10 2xl:pt-28 2xl:pb-24">
            <div className="flex flex-col items-start gap-5">
                <h1 className="font-heading text-foreground text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl 2xl:text-6xl">
                    I build fast,{" "}
                    <span className="font-hand text-primary text-4xl leading-none sm:text-5xl 2xl:text-6xl">
                        clean
                    </span>{" "}
                    web experiences
                </h1>

                <p className="text-muted-foreground max-w-md text-lg leading-relaxed 2xl:max-w-lg">
                    Full-stack developer based in Latvia, building reliable web applications with
                    TypeScript — driven by clean architecture, thoughtful engineering, and code
                    quality.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                    <Button
                        size="lg"
                        render={
                            <a
                                href="#projects"
                                onClick={onClick}
                            />
                        }
                    >
                        View my work
                        <ArrowDown />
                    </Button>
                </div>

                <div className="text-muted-foreground mt-2 flex items-center gap-4 text-sm">
                    <span className="inline-flex items-center gap-1.5">
                        <MapPin className="text-primary/70 size-4" /> Latvia
                    </span>

                    <Separator
                        orientation="vertical"
                        className="h-4"
                    />

                    <span className="inline-flex items-center gap-3">
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:text-foreground focus-visible:ring-ring inline-flex rounded-sm transition-[color,transform] duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
                            >
                                <s.icon className="size-4" />
                                <span className="sr-only">{s.label}</span>
                            </a>
                        ))}
                    </span>
                </div>
            </div>

            <div className="relative perspective-distant">
                <div
                    aria-hidden
                    className="bg-primary/5 pointer-events-none absolute -inset-4 rounded-3xl blur-2xl"
                />
                <div
                    ref={windowFrameRef}
                    className="relative transition-transform duration-200 ease-out motion-reduce:transition-none"
                >
                    <WindowFrame
                        title="ywwa@workstation: ~"
                        className="relative rounded-xl"
                        bodyClassName="space-y-4 px-6 py-8 font-mono text-sm leading-relaxed 2xl:px-8 2xl:py-10 2xl:text-base"
                    >
                        <p>
                            <span className="text-primary">$ </span>
                            <span className="text-foreground">whoami</span>
                        </p>
                        <p className="text-muted-foreground">
                            Gabriels Kukutis — full-stack developer
                        </p>

                        <p>
                            <span className="text-primary">$ </span>
                            <span className="text-foreground">cat philosophy.md</span>
                        </p>

                        <p className="text-muted-foreground">
                            quality first.{" "}
                            <span className="text-primary">it's a bug, not a feature.</span>
                        </p>

                        <p>
                            <span className="text-primary">$ </span>
                            <span className="text-foreground">status</span>
                            <span className="bg-primary ml-2 inline-block h-[1em] w-2 translate-y-0.5 animate-pulse" />
                        </p>
                    </WindowFrame>
                </div>
            </div>
        </section>
    );
}
