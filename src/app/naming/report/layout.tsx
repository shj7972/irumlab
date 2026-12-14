import type { Metadata } from "next";
import { canonical, NOINDEX_FOLLOW } from "@/lib/seo";

/**
 * /naming/report — 리포트 결제·생성 폼 페이지.
 * 입력값이 세션에만 존재하는 동적 화면이라 검색 색인 대상이 아니다.
 */
export const metadata: Metadata = {
    title: "상세 리포트 신청",
    description: "사주 작명 상세 리포트를 신청하고 PDF로 내려받으세요.",
    ...canonical("/naming/report"),
    robots: NOINDEX_FOLLOW,
};

export default function ReportLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
