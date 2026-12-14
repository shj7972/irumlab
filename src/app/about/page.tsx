import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { canonical } from "@/lib/seo";
import {
    Sparkles,
    Globe,
    Rocket,
    Heart,
    BookOpen,
    ShieldCheck,
    ClipboardCheck,
    AlertTriangle,
    ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
    title: "이룸랩 소개 - 서비스 원리와 콘텐츠 제작 기준",
    description:
        "이룸랩(irumlab.com)이 이름을 만드는 방식, 콘텐츠를 쓰고 검수하는 기준, 개인정보 처리와 분석 결과의 한계를 투명하게 안내합니다.",
    ...canonical("/about"),
    openGraph: {
        title: "이룸랩 소개 - 서비스 원리와 콘텐츠 제작 기준",
        description:
            "사주명리학 기반 작명과 AI 네이밍을 어떻게 만들고 검수하는지, 무엇을 보장하지 않는지 정리했습니다.",
    },
};

const SERVICES = [
    {
        icon: Sparkles,
        name: "AI 아기 작명",
        href: "/naming",
        desc: "생년월일시로 사주팔자를 세우고, 부족한 오행을 채우는 한글 이름 후보를 제안합니다.",
    },
    {
        icon: Globe,
        name: "영어 닉네임 제조기",
        href: "/naming/english",
        desc: "게임·인스타그램·유튜브 등 플랫폼과 스타일을 고르면 영어 닉네임 후보를 생성합니다.",
    },
    {
        icon: Rocket,
        name: "브랜드 네이밍",
        href: "/naming/brand",
        desc: "업종과 키워드에 맞는 브랜드 이름 후보와 도메인·상표 사용 가능성 참고 정보를 함께 보여줍니다.",
    },
    {
        icon: Heart,
        name: "이름 궁합",
        href: "/naming/compatibility",
        desc: "두 이름의 음운오행과 획수를 비교해 이름의 조화를 살펴봅니다.",
    },
];

const PRINCIPLES = [
    {
        icon: ClipboardCheck,
        title: "근거를 확인하고 씁니다",
        body: "플랫폼 정책, 법원 절차, 수수료처럼 바뀌는 정보는 공식 안내를 확인한 뒤 정리하고, 확인한 시점을 본문에 남깁니다. 확인하지 못한 내용은 추측해서 채우지 않고 '확인 필요'로 표시하거나 빼둡니다.",
    },
    {
        icon: ShieldCheck,
        title: "광고와 콘텐츠를 구분합니다",
        body: "수익은 광고 노출로 발생하며, 광고주로부터 콘텐츠 대가를 받고 특정 상품을 추천하지 않습니다. 광고 영역과 안내 문구는 본문과 분리해 표시합니다.",
    },
    {
        icon: BookOpen,
        title: "읽고 바로 쓸 수 있게 씁니다",
        body: "이름 후보를 나열하는 데서 끝내지 않고, 고르는 기준·피해야 할 조합·실제 적용 전 확인 항목까지 함께 정리합니다. 같은 내용을 검색어만 바꿔 반복하지 않도록 페이지마다 다루는 범위를 나눕니다.",
    },
    {
        icon: AlertTriangle,
        title: "한계를 먼저 말합니다",
        body: "명리학은 오랜 기간 축적된 전통 이론이지만 과학적으로 검증된 예측 도구는 아닙니다. 결과는 참고 자료이며, 의료·법률·투자 같은 전문적 판단을 대신하지 않습니다.",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-1">
                {/* 히어로 */}
                <section className="bg-brand-navy text-white px-6 py-12 md:rounded-b-[2.5rem]">
                    <div className="max-w-2xl mx-auto text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-gold text-xs font-bold mb-4">
                            <Sparkles size={12} /> About Irum Lab
                        </span>
                        <h1 className="text-3xl font-serif font-bold mb-3">이룸랩은 어떤 곳인가요</h1>
                        <p className="text-blue-100 text-sm leading-relaxed break-keep">
                            이름은 한 번 정하면 오래 부르게 되는 말입니다. 이룸랩은 사주명리학의 전통적인
                            틀과 계산 가능한 규칙을 조합해, 이름을 고민하는 시간을 조금 줄여주는 도구를 만듭니다.
                        </p>
                    </div>
                </section>

                <div className="max-w-2xl mx-auto px-5 py-10 space-y-10">
                    {/* 서비스 */}
                    <section>
                        <h2 className="text-xl font-serif font-bold text-gray-900 mb-1">제공하는 서비스</h2>
                        <p className="text-sm text-gray-500 mb-4">
                            네 가지 무료 도구와, 결과를 문서로 정리해 주는 상세 리포트가 있습니다.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {SERVICES.map((s) => (
                                <Link
                                    key={s.href}
                                    href={s.href}
                                    className="group rounded-2xl border border-gray-200 bg-white p-4 hover:border-brand-navy/30 transition-colors"
                                >
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <s.icon size={16} className="text-brand-navy" />
                                        <span className="font-bold text-sm text-gray-900">{s.name}</span>
                                        <ChevronRight
                                            size={14}
                                            className="ml-auto text-gray-300 group-hover:text-brand-navy transition-colors"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed break-keep">{s.desc}</p>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* 원리 */}
                    <section className="rounded-2xl border border-gray-200 bg-white p-6">
                        <h2 className="text-xl font-serif font-bold text-gray-900 mb-3">
                            이름은 이렇게 만들어집니다
                        </h2>
                        <ol className="space-y-3 text-sm text-gray-700 leading-relaxed break-keep">
                            <li className="flex gap-3">
                                <span className="shrink-0 w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-bold flex items-center justify-center">
                                    1
                                </span>
                                <span>
                                    <strong>사주 세우기.</strong> 입력한 생년월일과 태어난 시간으로 연·월·일·시의
                                    간지를 계산합니다. 절기(입춘 등) 경계와 시간대 처리가 결과에 영향을 주므로,
                                    출생 시간을 모를 때는 기본값으로 계산한 뒤 결과 화면에서 안내합니다.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="shrink-0 w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-bold flex items-center justify-center">
                                    2
                                </span>
                                <span>
                                    <strong>오행 균형 확인.</strong> 목·화·토·금·수 다섯 기운의 분포를 세어
                                    지나치게 많거나 부족한 기운을 찾습니다.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="shrink-0 w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-bold flex items-center justify-center">
                                    3
                                </span>
                                <span>
                                    <strong>한자·소리·획수 검토.</strong> 부족한 기운에 해당하는 자원오행의 한자를
                                    고르고, 발음의 음령오행과 획수 조합이 무리하지 않은지 확인합니다. 인명용 한자
                                    범위를 벗어난 글자는 후보에서 제외합니다.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="shrink-0 w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-bold flex items-center justify-center">
                                    4
                                </span>
                                <span>
                                    <strong>후보 생성과 정렬.</strong> 위 조건을 만족하는 조합을 만들고, 조건
                                    충족도 순으로 정렬해 보여줍니다. 최종 선택은 언제나 사용자의 몫입니다.
                                </span>
                            </li>
                        </ol>
                        <p className="mt-4 text-xs text-gray-500 leading-relaxed break-keep">
                            영어 닉네임과 브랜드 이름은 사주 대신 플랫폼 규칙(글자 수·허용 문자)과 업종 키워드를
                            기준으로 후보를 만듭니다. 자세한 기준은 각 도구 페이지와{" "}
                            <Link href="/blog" className="text-brand-navy underline underline-offset-2">
                                작명 블로그
                            </Link>
                            에서 확인할 수 있습니다.
                        </p>
                    </section>

                    {/* 콘텐츠 기준 */}
                    <section>
                        <h2 className="text-xl font-serif font-bold text-gray-900 mb-1">
                            콘텐츠 작성·검수 기준
                        </h2>
                        <p className="text-sm text-gray-500 mb-4">
                            블로그와 가이드 페이지는 아래 네 가지 원칙으로 쓰고 관리합니다.
                        </p>
                        <div className="space-y-3">
                            {PRINCIPLES.map((p) => (
                                <div key={p.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                                    <div className="flex items-center gap-2 mb-2">
                                        <p.icon size={16} className="text-brand-navy" />
                                        <h3 className="font-bold text-sm text-gray-900">{p.title}</h3>
                                    </div>
                                    <p className="text-sm text-gray-700 leading-relaxed break-keep">{p.body}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-3 text-xs text-gray-500 leading-relaxed break-keep">
                            콘텐츠는 운영자가 직접 작성하며, 정책·제도처럼 변동이 잦은 주제는 공식 문서를 다시
                            확인한 뒤 갱신합니다. 오류를 발견하시면{" "}
                            <Link href="/contact" className="text-brand-navy underline underline-offset-2">
                                문의하기
                            </Link>
                            로 알려주세요. 확인 후 수정합니다.
                        </p>
                    </section>

                    {/* 개인정보 */}
                    <section className="rounded-2xl bg-brand-gray p-6">
                        <h2 className="text-xl font-serif font-bold text-gray-900 mb-3">입력한 정보는 어떻게 되나요</h2>
                        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed break-keep">
                            <li>
                                생년월일·시간·이름 같은 입력값은 <strong>결과를 계산하는 동안에만</strong> 사용되며
                                회원가입이나 서버 저장 없이 처리됩니다.
                            </li>
                            <li>
                                브라우저를 닫으면 입력값은 남지 않습니다. 리포트 신청 시 입력 정보는 결제 흐름을
                                위해 브라우저 저장소(sessionStorage)에 임시로 보관되며, 결제가 끝나면 정리됩니다.
                            </li>
                            <li>
                                사이트 운영에는 구글 애널리틱스와 광고 사업자(구글 애드센스, 카카오 애드핏)의
                                쿠키가 사용됩니다. 자세한 내용은{" "}
                                <Link href="/privacy" className="text-brand-navy underline underline-offset-2">
                                    개인정보처리방침
                                </Link>
                                에 정리해 두었습니다.
                            </li>
                        </ul>
                    </section>

                    {/* 면책 */}
                    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                        <h2 className="text-lg font-bold text-amber-900 mb-2">알아두실 점</h2>
                        <ul className="space-y-2 text-sm text-amber-950/80 leading-relaxed break-keep">
                            <li>
                                분석 결과는 전통 명리학 이론과 입력값에 기반한 참고 자료입니다. 운명이나 성공을
                                보장하지 않습니다.
                            </li>
                            <li>
                                이름·상호의 최종 선택과 그에 따른 결과(등기, 상표 출원, 계정 생성 등)의 책임은
                                이용자에게 있습니다.
                            </li>
                            <li>
                                개명 절차, 상표 등록, 플랫폼 정책에 관한 안내는 일반적인 절차 설명이며 법률 자문이
                                아닙니다. 실제 신청 전에는 법원·지식재산처·각 플랫폼의 공식 안내를 확인하세요.
                            </li>
                            <li>
                                유료 리포트는 결제 즉시 생성되는 디지털 콘텐츠로, 생성이 시작된 뒤에는 환불이
                                제한됩니다. 자세한 조건은{" "}
                                <Link href="/terms" className="underline underline-offset-2">
                                    이용약관
                                </Link>
                                을 확인해 주세요.
                            </li>
                        </ul>
                    </section>

                    {/* 문의 */}
                    <section className="text-center py-4">
                        <h2 className="text-lg font-bold text-gray-900 mb-2">궁금한 점이 있으신가요?</h2>
                        <p className="text-sm text-gray-600 mb-4 break-keep">
                            서비스 문의, 오류 제보, 제휴 제안은 문의 페이지에서 안내드립니다.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3 text-sm font-bold text-white hover:bg-blue-900 transition-colors"
                        >
                            문의하기 <ChevronRight size={14} />
                        </Link>
                    </section>
                </div>
            </main>
        </div>
    );
}
