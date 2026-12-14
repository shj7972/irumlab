import type { Metadata } from "next";
import { canonical, NOINDEX_FOLLOW } from "@/lib/seo";

/**
 * /naming/result 는 "use client" 페이지(검색 파라미터 기반 동적 결과)라
 * 페이지 파일에서 metadata를 내보낼 수 없다. App Router 규칙에 따라
 * layout.tsx에서 색인 제외 설정을 적용한다.
 */
export const metadata: Metadata = {
    title: "사주 작명 결과",
    description: "사주 오행 분석 결과와 추천 이름을 확인하세요.",
    ...canonical("/naming/result"),
    robots: NOINDEX_FOLLOW,
};

export default function NamingResultLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
