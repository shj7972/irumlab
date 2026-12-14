import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import KakaoAdFit from "@/components/KakaoAdFit";
import { LONGTAIL_PAGES, getLongtailPage, STYLE_LABELS, PLATFORM_LABELS } from "@/lib/english-longtail";
import { EXAMPLES_BY_STYLE } from "./examples";
import { getGuideBody, getGuideFaq, getPlatformRules } from "./guide-content";
import ReportCTA from "@/components/ReportCTA";
import { Sparkles, RefreshCcw, ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => LONGTAIL_PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = getLongtailPage(slug);
    if (!page) return {};
    return {
        title: page.title,
        description: page.description,
        keywords: page.keywords,
        alternates: { canonical: absoluteUrl(`/naming/english/guide/${page.slug}`) },
        openGraph: {
            title: page.title,
            description: page.description,
            url: absoluteUrl(`/naming/english/guide/${page.slug}`),
            type: "website",
        },
    };
}

export default async function LongtailGuidePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getLongtailPage(slug);
    if (!page) notFound();

    const styleLabel = STYLE_LABELS[page.styleId];
    const examples = EXAMPLES_BY_STYLE[page.styleId] || [];
    const guideBody = getGuideBody(page);
    const guideFaq = getGuideFaq(page);
    const platformRules = getPlatformRules(page.platform);

    // 같은 플랫폼 가이드를 먼저 노출해 중복 링크 나열을 줄인다.
    const samePlatform = LONGTAIL_PAGES.filter((p) => p.slug !== page.slug && p.platform === page.platform);
    const otherPlatform = LONGTAIL_PAGES.filter((p) => p.slug !== page.slug && p.platform !== page.platform);

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="px-5 py-10 max-w-[720px] mx-auto">
                <nav className="text-xs text-gray-400 mb-3 flex flex-wrap items-center gap-1">
                    <Link href="/" className="hover:text-gray-600">홈</Link>
                    <ChevronRight size={12} />
                    <Link href="/naming/english" className="hover:text-gray-600">영어 닉네임 제조기</Link>
                    <ChevronRight size={12} />
                    <span className="text-gray-500">가이드</span>
                </nav>

                <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold mb-3">
                    {PLATFORM_LABELS[page.platform]} · {styleLabel} 스타일
                </span>
                <h1 className="text-2xl font-bold text-gray-900 leading-snug">{page.h1}</h1>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{page.intro}</p>

                {/* 예시 닉네임 10선 */}
                <section className="mt-8">
                    <h2 className="text-lg font-bold text-gray-800 mb-3">{styleLabel} 닉네임 예시 10선</h2>
                    <div className="grid grid-cols-2 gap-2">
                        {examples.map((ex) => (
                            <div key={ex} className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-800 text-center shadow-sm">
                                {ex}
                            </div>
                        ))}
                    </div>
                </section>

                {/* 툴 CTA */}
                <section className="mt-10 rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50 p-6 text-center">
                    <Sparkles className="inline text-purple-500" size={20} />
                    <h2 className="mt-2 text-lg font-bold text-gray-900">AI가 내 취향으로 만들어 드릴까요?</h2>
                    <p className="mt-1 text-sm text-gray-600">
                        키워드 입력 → {styleLabel} 스타일 자동 적용 → 5초 안에 5개 생성
                    </p>
                    <Link
                        href={`/naming/english/result?platform=${page.platform}&gender=neutral&styles=${page.styleId}&keywords=`}
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white hover:bg-purple-700 transition-colors"
                    >
                        <RefreshCcw size={14} /> 무료로 생성하기
                    </Link>
                </section>

                {/* 리포트 CTA (광고 열람) */}
                <div className="mt-6">
                    <ReportCTA tool="english" contextLabel="닉네임" />
                </div>

                {/* 확장 가이드 본문 */}
                <article className="mt-10 space-y-8 bg-white rounded-2xl border border-gray-200 p-6">
                    {guideBody
                        .filter((section) => section.paragraphs.length > 0 || (section.bullets && section.bullets.length > 0))
                        .map((section, idx) => {
                            const isRules = section.heading.includes("규칙 요약");
                            return (
                                <section key={idx}>
                                    <h2 className="text-lg font-bold text-gray-800 mb-3">{section.heading}</h2>
                                    {section.paragraphs.map((p, pi) => (
                                        <p key={pi} className="text-sm text-gray-700 leading-relaxed break-keep mb-2">{p}</p>
                                    ))}
                                    {isRules ? (
                                        <div className="mt-3 -mx-1 overflow-x-auto">
                                            <table className="w-full text-xs border-collapse">
                                                <caption className="sr-only">
                                                    {platformRules.name} 닉네임 규칙 요약
                                                </caption>
                                                <thead>
                                                    <tr className="bg-gray-50">
                                                        <th scope="col" className="text-left font-semibold text-gray-600 px-3 py-2 border border-gray-200 w-[38%]">항목</th>
                                                        <th scope="col" className="text-left font-semibold text-gray-600 px-3 py-2 border border-gray-200">규칙</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {platformRules.rows.map((row) => (
                                                        <tr key={row.label} className="align-top">
                                                            <th scope="row" className="text-left font-medium text-gray-800 px-3 py-2 border border-gray-200 bg-white">
                                                                {row.label}
                                                            </th>
                                                            <td className="text-gray-700 px-3 py-2 border border-gray-200 leading-relaxed break-keep">
                                                                {row.value}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            <p className="mt-2 text-[11px] text-gray-400 leading-relaxed break-keep">
                                                출처: {platformRules.source} · 확인일 2026년 12월 14일. 정책은 바뀔 수 있으므로
                                                가입·변경 화면의 안내가 우선합니다.
                                            </p>
                                        </div>
                                    ) : (
                                        section.bullets &&
                                        section.bullets.length > 0 && (
                                            <ul className="mt-2 space-y-2">
                                                {section.bullets.map((b, bi) => (
                                                    <li key={bi} className="text-sm text-gray-700 leading-relaxed break-keep flex gap-2">
                                                        <span className="text-purple-500 shrink-0">•</span>
                                                        <span>{b}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )
                                    )}
                                </section>
                            );
                        })}
                    {/* FAQ */}
                    <section>
                        <h2 className="text-lg font-bold text-gray-800 mb-4">자주 묻는 질문</h2>
                        <div className="space-y-3">
                            {guideFaq.map((f, fi) => (
                                <details key={fi} className="group border border-gray-200 rounded-xl overflow-hidden">
                                    <summary className="flex items-center justify-between px-4 py-3 bg-gray-50 cursor-pointer text-sm font-semibold text-gray-800">
                                        Q. {f.q}
                                        <ChevronRight size={14} className="text-gray-400 group-open:rotate-90 transition-transform" />
                                    </summary>
                                    <div className="px-4 py-3 text-sm text-gray-700 leading-relaxed break-keep">{f.a}</div>
                                </details>
                            ))}
                        </div>
                    </section>
                    <p className="text-xs text-gray-400 leading-relaxed border-t border-gray-100 pt-4">
                        본 가이드는 일반적인 이름짓기 원칙과 각 서비스의 공개된 정책을 정리한 안내입니다.
                        서비스별 닉네임 정책·길이 제한·금칙어는 운영사 사정에 따라 바뀔 수 있으므로,
                        실제 적용 전에는 해당 서비스의 공식 안내를 확인하세요.
                    </p>
                </article>

                <div className="mt-8">
                    <KakaoAdFit />
                </div>

                {/* 관련 페이지 — 같은 플랫폼 우선 */}
                <section className="mt-10">
                    <h2 className="text-base font-bold text-gray-800 mb-1">
                        {PLATFORM_LABELS[page.platform]} 닉네임 가이드 더 보기
                    </h2>
                    <p className="text-xs text-gray-500 mb-3">
                        같은 플랫폼에서 스타일만 다른 가이드입니다. 원하는 톤을 고르세요.
                    </p>
                    <div className="grid gap-2">
                        {samePlatform.map((p) => (
                            <Link
                                key={p.slug}
                                href={`/naming/english/guide/${p.slug}`}
                                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:border-purple-300 transition-colors"
                            >
                                {p.h1}
                                <ChevronRight size={14} className="text-gray-400" />
                            </Link>
                        ))}
                        <Link
                            href="/naming/english"
                            className="flex items-center justify-between rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-semibold text-purple-700 hover:border-purple-400 transition-colors"
                        >
                            영어 닉네임 제조기 전체 보기
                            <ChevronRight size={14} />
                        </Link>
                    </div>
                    {otherPlatform.length > 0 && (
                        <details className="mt-3 rounded-xl border border-gray-200 bg-white">
                            <summary className="px-4 py-3 text-xs text-gray-600 cursor-pointer">
                                다른 플랫폼 가이드 {otherPlatform.length}개 펼쳐보기
                            </summary>
                            <div className="px-4 pb-4 grid gap-1.5">
                                {otherPlatform.map((p) => (
                                    <Link
                                        key={p.slug}
                                        href={`/naming/english/guide/${p.slug}`}
                                        className="text-xs text-gray-600 hover:text-purple-700"
                                    >
                                        · {p.h1}
                                    </Link>
                                ))}
                            </div>
                        </details>
                    )}
                </section>
            </main>
        </div>
    );
}
