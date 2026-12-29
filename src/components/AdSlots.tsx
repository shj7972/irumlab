"use client";

import { usePathname } from "next/navigation";
import KakaoAdFit from "@/components/KakaoAdFit";
import KakaoAdFitSidebarPC from "@/components/KakaoAdFitSidebarPC";
import KakaoAdFitSticky from "@/components/KakaoAdFitSticky";

const AD_EXCLUDED_PREFIXES = [
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/naming/report",
];

function isAdExcludedPath(pathname: string | null): boolean {
    if (!pathname) return false;
    return AD_EXCLUDED_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
}

export function BottomAdSlot() {
    const pathname = usePathname();
    if (isAdExcludedPath(pathname)) return null;
    return <KakaoAdFit />;
}

export function SidebarAdSlot() {
    const pathname = usePathname();
    if (isAdExcludedPath(pathname)) return null;
    return (
        <aside className="hidden 2xl:flex flex-col gap-4 shrink-0 w-[316px] sticky top-24 self-start">
            <KakaoAdFitSidebarPC
                adUnit="DAN-VO1F14uCGwl5bwdp"
                adWidth="300"
                adHeight="250"
            />
        </aside>
    );
}

export function StickyAdSlot() {
    const pathname = usePathname();
    if (isAdExcludedPath(pathname)) return null;
    return (
        <KakaoAdFitSticky
            adUnit="DAN-49Y2jYXPDMcFaJr7"
            adWidth="320"
            adHeight="100"
        />
    );
}
