import type { Metadata } from "next";
import { canonical, NOINDEX_FOLLOW } from "@/lib/seo";

/** /naming/report/success — 결제 승인 리다이렉트 전용 페이지 (색인 제외) */
export const metadata: Metadata = {
    title: "결제 확인",
    description: "결제 승인 결과를 확인합니다.",
    ...canonical("/naming/report/success"),
    robots: NOINDEX_FOLLOW,
};

export default function ReportSuccessLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
