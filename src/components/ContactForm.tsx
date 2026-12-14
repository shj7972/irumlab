"use client";

import { useState } from "react";
import {
    Send,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ShieldAlert,
    RotateCcw,
} from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

/** 문의 유형 — 값은 Netlify Forms로 그대로 전송된다. */
const INQUIRY_TYPES = [
    { value: "bug", label: "오류 제보" },
    { value: "service", label: "서비스 이용 문의" },
    { value: "etc", label: "기타" },
];

const MAX_MESSAGE = 2000;
const MAX_NAME = 40;
const MAX_EMAIL = 120;

/** Netlify Forms가 정적 사이트에서 폼을 감지하도록 두는 정적 폼 경로. */
const FORM_ENDPOINT = "/__forms.html";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const inputClass =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20 transition-colors";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [inquiryType, setInquiryType] = useState("");
    const [message, setMessage] = useState("");
    const [consent, setConsent] = useState(false);
    const [status, setStatus] = useState<Status>("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const resetFields = () => {
        setName("");
        setEmail("");
        setInquiryType("");
        setMessage("");
        setConsent(false);
        setErrorMessage("");
    };

    const validate = (): string | null => {
        if (!name.trim()) return "이름 또는 닉네임을 입력해 주세요.";
        if (!EMAIL_PATTERN.test(email.trim())) {
            return "회신받을 이메일 주소를 정확히 입력해 주세요.";
        }
        if (!inquiryType) return "문의 유형을 선택해 주세요.";
        if (message.trim().length < 10) {
            return "문의 내용을 10자 이상 적어 주세요. 상황을 알려주실수록 확인이 빠릅니다.";
        }
        if (!consent) return "회신을 위한 개인정보 수집·이용에 동의해 주세요.";
        return null;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (status === "submitting") return;

        const problem = validate();
        if (problem) {
            setStatus("error");
            setErrorMessage(problem);
            return;
        }

        setStatus("submitting");
        setErrorMessage("");

        // Netlify Forms는 폼 이름과 필드 이름을 그대로 받아 저장한다.
        const body = new URLSearchParams({
            "form-name": "contact",
            name: name.trim(),
            email: email.trim(),
            inquiryType,
            message: message.trim(),
            consent: consent ? "yes" : "no",
            "bot-field": "",
        });

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: body.toString(),
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            resetFields();
            setStatus("success");
        } catch {
            setStatus("error");
            setErrorMessage(
                "문의를 보내지 못했습니다. 잠시 후 다시 시도해 주시고, 계속 안 되면 페이지 아래 보조 접수 창구를 이용해 주세요."
            );
        }
    };

    if (status === "success") {
        return (
            <div className="rounded-2xl border-2 border-brand-navy/15 bg-white p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                    <CheckCircle2 size={28} className="text-emerald-600" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">문의가 접수되었습니다</h2>
                <p className="text-sm text-gray-700 leading-relaxed break-keep mb-5">
                    적어주신 이메일로 답변드립니다. 보통 영업일 기준 며칠 안에 회신하며,
                    원인 확인이 필요한 오류는 진행 상황을 먼저 알려드립니다.
                </p>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition-colors hover:border-brand-navy/40"
                >
                    <RotateCcw size={14} /> 새 문의 작성하기
                </button>
            </div>
        );
    }

    return (
        <form
            name="contact"
            method="POST"
            onSubmit={handleSubmit}
            className="rounded-2xl border-2 border-brand-navy/15 bg-white p-6"
        >
            {/* 스팸 봇 유인용 허니팟 — 사람에게는 보이지 않는다. */}
            <p className="hidden" aria-hidden="true">
                <label htmlFor="bot-field">이 항목은 비워 두세요.</label>
                <input id="bot-field" name="bot-field" tabIndex={-1} autoComplete="off" />
            </p>

            <h2 className="text-lg font-bold text-gray-900 mb-1">문의 보내기</h2>
            <p className="text-sm text-gray-600 leading-relaxed break-keep mb-5">
                아래 내용을 적어 보내주시면 확인 후 적어주신 이메일로 답변드립니다.
                이 페이지에는 이메일 주소를 공개하지 않아 스팸 메일을 받지 않습니다.
            </p>

            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-bold text-gray-800">
                            이름 또는 닉네임 <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            maxLength={MAX_NAME}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="예: 홍길동"
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-bold text-gray-800">
                            회신받을 이메일 <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            maxLength={MAX_EMAIL}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="답변을 받을 주소"
                            className={inputClass}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="contact-type" className="mb-1.5 block text-sm font-bold text-gray-800">
                        문의 유형 <span className="text-red-500">*</span>
                    </label>
                    <select
                        id="contact-type"
                        name="inquiryType"
                        required
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className={inputClass}
                    >
                        <option value="">선택해 주세요</option>
                        {INQUIRY_TYPES.map((type) => (
                            <option key={type.value} value={type.value}>
                                {type.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <div className="mb-1.5 flex items-end justify-between gap-2">
                        <label htmlFor="contact-message" className="block text-sm font-bold text-gray-800">
                            문의 내용 <span className="text-red-500">*</span>
                        </label>
                        <span className="text-xs text-gray-400">
                            {message.length} / {MAX_MESSAGE}
                        </span>
                    </div>
                    <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={7}
                        maxLength={MAX_MESSAGE}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="사용한 기능과 경로, 사용한 기기·브라우저, 문제가 생긴 시각(한국 시간 기준)을 함께 적어주시면 확인이 빠릅니다."
                        className={`${inputClass} resize-y leading-relaxed`}
                    />
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3">
                    <ShieldAlert size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-900 leading-relaxed break-keep">
                        <strong>주민등록번호, 카드번호, 계좌번호, 비밀번호</strong> 같은 민감한 정보는 적지 마세요.
                        개인정보가 필요한 문의는 내용에 &ldquo;개인정보 포함&rdquo;이라고만 남겨주시면 별도 방법을
                        안내드립니다.
                    </p>
                </div>

                <label htmlFor="contact-consent" className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed break-keep">
                    <input
                        id="contact-consent"
                        name="consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 accent-brand-navy"
                    />
                    <span>
                        답변을 위해 이름(닉네임)과 이메일 주소를 수집·이용하는 데 동의합니다. 접수 내용은 문의 응대
                        목적으로만 사용합니다. <span className="text-red-500">*</span>
                    </span>
                </label>

                {status === "error" && errorMessage && (
                    <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-3">
                        <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-red-700 leading-relaxed break-keep">{errorMessage}</p>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
                >
                    {status === "submitting" ? (
                        <>
                            <Loader2 size={15} className="animate-spin" /> 보내는 중…
                        </>
                    ) : (
                        <>
                            <Send size={15} /> 문의 보내기
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
