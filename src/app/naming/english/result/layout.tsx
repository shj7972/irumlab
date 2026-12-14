import type { Metadata } from "next";
import { canonical, NOINDEX_FOLLOW } from "@/lib/seo";

/** /naming/english/result — 검색 파라미터 기반 동적 결과 페이지 (색인 제외) */
export const metadata: Metadata = {
    title: "영어 닉네임 생성 결과",
    description: "AI가 생성한 영어 닉네임 후보를 확인하고 저장하세요.",
    ...canonical("/naming/english/result"),
    robots: NOINDEX_FOLLOW,
};

export default function EnglishResultLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
