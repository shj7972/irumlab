import type { Metadata } from "next";
import { canonical, NOINDEX_FOLLOW } from "@/lib/seo";

/** /naming/report/ad — 광고 시청 후 리포트 잠금 해제 페이지 (색인 제외) */
export const metadata: Metadata = {
    title: "리포트 열람",
    description: "광고 시청 후 상세 리포트를 확인합니다.",
    ...canonical("/naming/report/ad"),
    robots: NOINDEX_FOLLOW,
};

export default function ReportAdLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
