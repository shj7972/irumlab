"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ReportCTAProps {
    tool: "baby" | "english" | "brand";
    /** CTA 하단 문구에 노출할 맥락 (예: 아이 이름, 닉네임, 브랜드) */
    contextLabel: string;
}

/**
 * 상세 리포트 안내 CTA — 무료 결과 화면 직후 1회 노출
 */
export default function ReportCTA({ tool, contextLabel }: ReportCTAProps) {
    return (
        <div
            className="mt-8 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm"
            data-analytics={`report-cta-${tool}`}
        >
            <div className="flex items-center gap-2 mb-2">
                <span className="bg-amber-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">REPORT</span>
                <p className="text-xs font-semibold text-amber-700">사주까지 맞는 이름이 궁금하다면?</p>
            </div>
            <h3 className="text-base font-bold text-gray-900 leading-snug">
                {contextLabel}에 사주 궁합을 더해보세요
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-gray-600">
                <li>• 생년월일시 입력 → 내 사주 오행 분석</li>
                <li>• 나와 궁합이 맞는 이름 <strong>20개 + 심층 해설 5건</strong></li>
                <li>• 인쇄·PDF 저장 가능한 정리 리포트</li>
            </ul>
            <div className="mt-4 flex items-center justify-end">
                <Link
                    href={`/naming/report?tool=${tool}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-amber-600 transition-colors"
                >
                    상세 리포트 보기
                    <ChevronRight size={14} />
                </Link>
            </div>
        </div>
    );
}
