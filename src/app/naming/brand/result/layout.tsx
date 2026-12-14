import type { Metadata } from "next";
import { canonical, NOINDEX_FOLLOW } from "@/lib/seo";

/** /naming/brand/result — 검색 파라미터 기반 동적 결과 페이지 (색인 제외) */
export const metadata: Metadata = {
    title: "브랜드 네이밍 결과",
    description: "업종과 키워드로 생성한 브랜드 이름 후보와 도메인·상표 검증 결과를 확인하세요.",
    ...canonical("/naming/brand/result"),
    robots: NOINDEX_FOLLOW,
};

export default function BrandResultLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
