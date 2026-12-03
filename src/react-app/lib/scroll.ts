import type Lenis from "lenis";

export function scrollToTop(lenis: Lenis | null | undefined) {
    if (lenis) lenis.scrollTo(0);
}

type ScrollToSectionOptions = {
    onComplete?: () => void;
};

export function scrollToSection(
    lenis: Lenis | null | undefined,
    id: string,
    { onComplete }: ScrollToSectionOptions = {},
) {
    if (lenis) lenis.scrollTo(`#${id}`, { offset: -72, onComplete });
}
