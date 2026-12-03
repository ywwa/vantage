import { useLenis } from "lenis/react";
import { ChevronDown, Move } from "lucide-react";
import {
    useEffect,
    useRef,
    useState,
    type DragEvent,
    type MouseEvent,
    type PointerEvent,
} from "react";
import { Link } from "react-router-dom";

import header from "@/data/header";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

import { WindowFrame } from "./ui/window-frame";

const VIEWPORT_MARGIN = 8;
const SETTLE_DURATION = 750;
const NAVIGATION_LOCK_TIMEOUT = 1600;

const NAV_SECTION_IDS = new Set(header.links.map(({ id }) => id));

function ActiveCaret() {
    return (
        <span
            aria-hidden
            className="bg-primary motion-safe:animate-caret-blink ml-0.5 inline-block h-3 w-1"
        />
    );
}

export default function AppHeader() {
    const lenis = useLenis();
    const [activeId, setActiveId] = useState(header.links[0].id);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [windowPosition, setWindowPosition] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [settling, setSettling] = useState(false);
    const settleTimer = useRef<number | null>(null);
    const navigationLock = useRef<string | null>(null);
    const navigationLockTimer = useRef<number | null>(null);
    const mobileNavRef = useRef<HTMLDivElement | null>(null);
    const dragRef = useRef<{
        originX: number;
        originY: number;
        rect: DOMRect;
        startX: number;
        startY: number;
    } | null>(null);

    const releaseNavigationLock = () => {
        navigationLock.current = null;
        if (navigationLockTimer.current !== null) {
            window.clearTimeout(navigationLockTimer.current);
            navigationLockTimer.current = null;
        }
    };

    useEffect(() => {
        let frame = 0;

        const updateActiveSection = () => {
            frame = 0;
            if (navigationLock.current) return;

            const marker = window.innerHeight * 0.35;
            let current = header.links[0].id;
            let closestTop = -Infinity;

            const sections = Array.from(
                document.querySelectorAll<HTMLElement>("main section[id]"),
            ).filter((section) => NAV_SECTION_IDS.has(section.id));

            for (const section of sections) {
                const top = section.getBoundingClientRect().top;
                if (top <= marker && top > closestTop) {
                    closestTop = top;
                    current = section.id;
                }
            }

            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            if (atBottom && sections.length > 0) {
                current = sections[sections.length - 1].id;
            }

            setActiveId(current);
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(updateActiveSection);
        };

        updateActiveSection();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    useEffect(() => {
        return () => {
            if (navigationLockTimer.current !== null) {
                window.clearTimeout(navigationLockTimer.current);
            }
            if (settleTimer.current !== null) {
                window.clearTimeout(settleTimer.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!mobileOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMobileOpen(false);
        };
        const onPointerDown = (event: globalThis.PointerEvent) => {
            const target = event.target;
            if (target instanceof Node && !mobileNavRef.current?.contains(target)) {
                setMobileOpen(false);
            }
        };

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [mobileOpen]);

    const onNavigationalClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
        event.preventDefault();
        releaseNavigationLock();
        navigationLock.current = id;
        navigationLockTimer.current = window.setTimeout(
            releaseNavigationLock,
            NAVIGATION_LOCK_TIMEOUT,
        );
        setActiveId(id);
        setMobileOpen(false);
        scrollToSection(lenis, id, { onComplete: releaseNavigationLock });
    };

    const onWindowPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;

        if (settleTimer.current !== null) {
            window.clearTimeout(settleTimer.current);
            settleTimer.current = null;
        }
        setSettling(false);
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            originX: windowPosition.x,
            originY: windowPosition.y,
            rect: event.currentTarget.getBoundingClientRect(),
            startX: event.clientX,
            startY: event.clientY,
        };
        setDragging(true);
    };

    const onWindowPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag) return;

        const { rect } = drag;
        const deltaX = event.clientX - drag.startX;
        const deltaY = event.clientY - drag.startY;
        const boundedX = Math.min(
            Math.max(deltaX, VIEWPORT_MARGIN - rect.left),
            window.innerWidth - VIEWPORT_MARGIN - rect.right,
        );
        const boundedY = Math.min(
            Math.max(deltaY, VIEWPORT_MARGIN - rect.top),
            window.innerHeight - VIEWPORT_MARGIN - rect.bottom,
        );

        setWindowPosition({
            x: drag.originX + boundedX,
            y: drag.originY + boundedY,
        });
    };

    const onWindowPointerUp = (event: PointerEvent<HTMLDivElement>) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        dragRef.current = null;
        setDragging(false);
        setSettling(true);
        settleTimer.current = window.setTimeout(() => {
            setSettling(false);
            settleTimer.current = null;
        }, SETTLE_DURATION + 50);
    };

    const resetWindowPosition = () => {
        if (settleTimer.current !== null) {
            window.clearTimeout(settleTimer.current);
        }
        setSettling(true);
        setWindowPosition({ x: 0, y: 0 });
        settleTimer.current = window.setTimeout(() => {
            setSettling(false);
            settleTimer.current = null;
        }, SETTLE_DURATION + 50);
    };

    const onDragStart = (event: DragEvent<HTMLElement>) => event.preventDefault();

    return (
        <header className="pointer-events-none fixed inset-0 z-40 select-none [-webkit-touch-callout:none]">
            <div className="absolute top-2 left-1/2 w-[min(24rem,calc(100vw-1.5rem))] -translate-x-1/2 sm:top-6 sm:left-6 sm:w-96 sm:translate-x-0">
                <WindowFrame
                    title="ywwa@workstation: ~/site"
                    className={cn(
                        "group pointer-events-auto bg-background w-full shadow-[0_12px_40px_rgb(0_0_0/0.2)] will-change-transform",
                        dragging
                            ? "cursor-grabbing [transition:transform_90ms_cubic-bezier(0.2,0.75,0.3,1)]"
                            : "cursor-default",
                        settling && "[transition:transform_750ms_cubic-bezier(0.34,1.56,0.64,1)]",
                    )}
                    headerClassName="px-3 py-2"
                    titleClassName="ml-2"
                    headerProps={{
                        onPointerDown: onWindowPointerDown,
                        onPointerMove: onWindowPointerMove,
                        onPointerUp: onWindowPointerUp,
                        onPointerCancel: onWindowPointerUp,
                        onDoubleClick: resetWindowPosition,
                        title: "Drag to move · double-click to reset",
                        className: dragging
                            ? "cursor-grabbing touch-none select-none"
                            : "cursor-grab touch-none",
                    }}
                    style={{
                        transform: `translate3d(${windowPosition.x}px, ${windowPosition.y}px, 0)`,
                    }}
                >
                    <div
                        ref={mobileNavRef}
                        className="sm:hidden"
                        onDragStart={onDragStart}
                    >
                        <button
                            type="button"
                            onClick={() => setMobileOpen((open) => !open)}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-tree-nav"
                            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex w-full items-center justify-between gap-4 px-3 py-2.5 font-mono text-xs select-none focus-visible:ring-2 focus-visible:outline-none"
                        >
                            <span className="truncate">
                                <span className="text-primary">$</span> ./
                                {header.links
                                    .find(({ id }) => id === activeId)
                                    ?.label.toLowerCase()}
                                /
                            </span>
                            <ChevronDown
                                className={cn(
                                    "size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                                    mobileOpen && "rotate-180",
                                )}
                            />
                        </button>
                        <div
                            id="mobile-tree-nav"
                            aria-hidden={!mobileOpen}
                            inert={!mobileOpen}
                            className={cn(
                                "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                                mobileOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0",
                            )}
                        >
                            <div className="min-h-0 overflow-hidden">
                                <nav
                                    aria-label="Page sections"
                                    className="border-border/60 border-t px-3 py-2 font-mono text-xs"
                                >
                                    <p className="text-muted-foreground">
                                        <span className="text-primary">$</span> tree .
                                    </p>
                                    <div className="mt-1">
                                        {header.links.map(({ to, id, label }, index) => {
                                            const active = activeId === id;
                                            const branch =
                                                index === header.links.length - 1 ? "└──" : "├──";
                                            return (
                                                <Link
                                                    key={id}
                                                    to={to}
                                                    draggable={false}
                                                    onClick={(event) =>
                                                        onNavigationalClick(event, id)
                                                    }
                                                    aria-current={active ? "location" : undefined}
                                                    className={cn(
                                                        "focus-visible:ring-ring flex items-center gap-2 rounded-sm py-1 transition-[color,transform] duration-200 select-none hover:translate-x-0.5 focus-visible:ring-2 focus-visible:outline-none",
                                                        active
                                                            ? "text-primary"
                                                            : "text-muted-foreground hover:text-foreground",
                                                    )}
                                                >
                                                    <span
                                                        className={cn(
                                                            "transition-colors",
                                                            active
                                                                ? "text-primary/60"
                                                                : "text-border",
                                                        )}
                                                    >
                                                        {branch}
                                                    </span>
                                                    <span>{label.toLowerCase()}/</span>
                                                    {active && <ActiveCaret />}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>

                    <nav
                        aria-label="Page sections"
                        className="hidden px-3 py-3 font-mono text-xs sm:block"
                        onDragStart={onDragStart}
                    >
                        <p className="text-muted-foreground flex items-center justify-between gap-3">
                            <span>
                                <span className="text-primary">$</span> tree .
                            </span>
                            <span className="text-muted-foreground/50 flex shrink-0 items-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                <Move className="size-3" />
                                drag window
                            </span>
                        </p>

                        <div className="mt-1">
                            {header.links.map(({ to, id, label }, index) => {
                                const active = activeId === id;
                                const branch = index === header.links.length - 1 ? "└──" : "├──";

                                return (
                                    <Link
                                        key={id}
                                        to={to}
                                        draggable={false}
                                        onClick={(event) => onNavigationalClick(event, id)}
                                        aria-current={active ? "location" : undefined}
                                        className={cn(
                                            "focus-visible:ring-ring flex items-center gap-2 rounded-sm py-0.5 transition-[color,transform] duration-200 select-none hover:translate-x-0.5 focus-visible:ring-2 focus-visible:outline-none",
                                            active
                                                ? "text-primary"
                                                : "text-muted-foreground hover:text-foreground",
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "transition-colors",
                                                active ? "text-primary/60" : "text-border",
                                            )}
                                        >
                                            {branch}
                                        </span>
                                        <span>{label.toLowerCase()}/</span>
                                        {active && <ActiveCaret />}
                                    </Link>
                                );
                            })}
                        </div>
                    </nav>
                </WindowFrame>
            </div>
        </header>
    );
}
