import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { canonical } from "@/lib/seo";
import {
    MessageSquare,
    Bug,
    Handshake,
    ExternalLink,
    ShieldAlert,
    Clock,
    CheckCircle2,
    ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
    title: "문의하기 - 서비스 문의·오류 제보·제휴 안내",
    description:
        "이룸랩 서비스 이용 문의, 오류 제보, 제휴 문의 접수 방법을 안내합니다. 현재 접수 창구는 공개 이슈 트래커이며, 전용 이메일은 준비 중입니다.",
    ...canonical("/contact"),
    openGraph: {
        title: "문의하기 - 서비스 문의·오류 제보·제휴 안내",
        description: "이룸랩에 문의하는 방법과, 문의 전에 확인하면 좋은 항목을 정리했습니다.",
    },
};

/** 공개 저장소 이슈 트래커 — 저장소에 별도 문의 채널이 없어 현재 접수 창구로 사용한다. */
const ISSUE_NEW_URL = "https://github.com/shj7972/irumlab/issues/new";
const ISSUE_LIST_URL = "https://github.com/shj7972/irumlab/issues";

const CATEGORIES = [
    {
        icon: MessageSquare,
        title: "서비스 이용 문의",
        body: "작명 결과, 영어 닉네임, 브랜드 네이밍, 이름 궁합 사용 중 궁금한 점. 어떤 기능을 어떤 조건으로 사용했는지 함께 알려주시면 확인이 빠릅니다.",
        labels: ["이용 중 오류가 아니라 사용법이 궁금한 경우", "결과가 예상과 다른 경우"],
    },
    {
        icon: Bug,
        title: "오류 제보",
        body: "버튼이 동작하지 않거나 결과가 표시되지 않는 경우. 브라우저·기기·사용한 기능·발생 시각을 적어 주시면 재현에 도움이 됩니다.",
        labels: ["화면이 멈추거나 결과가 비어 있는 경우", "결제 후 리포트가 생성되지 않는 경우"],
    },
    {
        icon: Handshake,
        title: "제휴·비즈니스 문의",
        body: "콘텐츠 제휴, API·데이터 관련 문의, 광고·배너 제휴. 목적과 일정을 간단히 적어 주세요.",
        labels: ["콘텐츠·링크 제휴", "광고 지면 문의"],
    },
];

const CHECKLIST = [
    "사용한 기능과 경로 (예: /naming/english → 결과 화면)",
    "입력한 값 중 결과에 영향을 주는 항목 (생년월일시, 플랫폼, 키워드 등)",
    "사용한 기기와 브라우저 (예: 갤럭시 S23 / 크롬 최신 버전)",
    "문제가 생긴 시각 (한국 시간 기준)",
    "화면에 표시된 오류 문구가 있다면 그대로",
    "결제 관련이면 주문번호와 결제 시각",
];

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-1">
                <section className="bg-brand-navy text-white px-6 py-12 md:rounded-b-[2.5rem]">
                    <div className="max-w-2xl mx-auto text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-gold text-xs font-bold mb-4">
                            <MessageSquare size={12} /> Contact
                        </span>
                        <h1 className="text-3xl font-serif font-bold mb-3">문의하기</h1>
                        <p className="text-blue-100 text-sm leading-relaxed break-keep">
                            서비스 이용, 오류 제보, 제휴 제안을 받고 있습니다. 아래 접수 창구로 남겨주시면
                            확인 후 순차적으로 답변드립니다.
                        </p>
                    </div>
                </section>

                <div className="max-w-2xl mx-auto px-5 py-10 space-y-10">
                    {/* 접수 창구 */}
                    <section className="rounded-2xl border-2 border-brand-navy/15 bg-white p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-2">현재 접수 창구</h2>
                        <p className="text-sm text-gray-700 leading-relaxed break-keep mb-4">
                            이룸랩은 별도 고객센터 전화를 운영하지 않습니다. 문의는 공개 이슈 트래커로 접수하며,
                            담당자가 확인한 뒤 같은 스레드에 답변을 남깁니다. 다른 이용자에게도 도움이 되는
                            질문이라면 공개로 남겨두고 있습니다.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <a
                                href={ISSUE_NEW_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-white hover:bg-blue-900 transition-colors"
                            >
                                <ExternalLink size={14} /> 새 문의 남기기
                            </a>
                            <a
                                href={ISSUE_LIST_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-700 hover:border-brand-navy/40 transition-colors"
                            >
                                접수된 문의 보기
                            </a>
                        </div>
                        <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3">
                            <ShieldAlert size={16} className="text-amber-600 shrink-0 mt-0.5" />
                            <p className="text-xs text-amber-900 leading-relaxed break-keep">
                                접수 창구는 공개되어 있습니다. <strong>주민등록번호, 카드번호, 계좌번호, 비밀번호</strong>
                                같은 민감한 정보는 절대 적지 마세요. 개인정보가 필요한 문의는 본문에 &ldquo;개인정보
                                포함&rdquo;이라고만 남겨주시면 별도 방법을 안내드립니다.
                            </p>
                        </div>
                        <p className="mt-3 text-xs text-gray-500 leading-relaxed break-keep">
                            전용 이메일 주소는 준비 중입니다. 개설되면 이 페이지에 주소와 접수 양식을 함께
                            안내드리겠습니다.
                        </p>
                    </section>

                    {/* 문의 유형 */}
                    <section>
                        <h2 className="text-xl font-serif font-bold text-gray-900 mb-1">문의 유형</h2>
                        <p className="text-sm text-gray-500 mb-4">어떤 내용인지에 따라 준비할 자료가 다릅니다.</p>
                        <div className="space-y-3">
                            {CATEGORIES.map((c) => (
                                <div key={c.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                                    <div className="flex items-center gap-2 mb-2">
                                        <c.icon size={16} className="text-brand-navy" />
                                        <h3 className="font-bold text-sm text-gray-900">{c.title}</h3>
                                    </div>
                                    <p className="text-sm text-gray-700 leading-relaxed break-keep">{c.body}</p>
                                    <ul className="mt-2 space-y-1">
                                        {c.labels.map((l) => (
                                            <li key={l} className="text-xs text-gray-500 flex gap-1.5">
                                                <span className="text-brand-gold">·</span>
                                                <span>{l}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 체크리스트 */}
                    <section className="rounded-2xl bg-brand-gray p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-3">문의에 함께 적어주세요</h2>
                        <ul className="space-y-2">
                            {CHECKLIST.map((item) => (
                                <li key={item} className="flex gap-2 text-sm text-gray-700 leading-relaxed break-keep">
                                    <CheckCircle2 size={15} className="text-brand-navy shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-xs text-gray-500 leading-relaxed break-keep">
                            이 항목들이 있으면 한 번에 확인이 끝나는 경우가 많습니다. 반대로 개인 식별 정보는
                            필요한 부분만 적어 주세요.
                        </p>
                    </section>

                    {/* 답변 안내 */}
                    <section className="rounded-2xl border border-gray-200 bg-white p-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Clock size={16} className="text-brand-navy" />
                            <h2 className="text-lg font-bold text-gray-900">답변까지 걸리는 시간</h2>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed break-keep">
                            접수 순서대로 확인하며, 보통 영업일 기준 며칠 안에 답변을 남깁니다. 원인 확인에
                            시간이 필요한 오류는 진행 상황을 먼저 알려드리고, 해결되면 같은 스레드에 정리해
                            둡니다. 주말·공휴일에는 답변이 늦어질 수 있습니다.
                        </p>
                        <p className="mt-3 text-xs text-gray-500 leading-relaxed break-keep">
                            결제·환불 조건은{" "}
                            <Link href="/terms" className="text-brand-navy underline underline-offset-2">
                                이용약관
                            </Link>
                            , 개인정보 처리 방식은{" "}
                            <Link href="/privacy" className="text-brand-navy underline underline-offset-2">
                                개인정보처리방침
                            </Link>
                            에 정리되어 있습니다. 문의 전에 한 번 확인해 보시면 답을 더 빨리 찾으실 수 있습니다.
                        </p>
                    </section>

                    {/* 관련 링크 */}
                    <section className="text-center py-2">
                        <p className="text-sm text-gray-600 mb-3">서비스 소개와 콘텐츠 기준이 궁금하시다면</p>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-700 hover:border-brand-navy/40 transition-colors"
                        >
                            이룸랩 소개 보기 <ChevronRight size={14} />
                        </Link>
                    </section>
                </div>
            </main>
        </div>
    );
}
