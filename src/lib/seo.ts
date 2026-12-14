/**
 * 사이트 전역 SEO 상수와 캐노니컬(canonical) 헬퍼
 *
 * 배경
 * - 서치콘솔 "사용자가 선택한 표준이 없는 중복 페이지" 경고 대응.
 * - next.config.ts의 trailingSlash: true + output: "export" 조합에서는 실제 서빙 URL이
 *   `/naming/english/` 처럼 끝 슬래시를 포함한다. 캐노니컬도 같은 형태여야
 *   구글이 자기 자신을 가리키는 표준 URL로 인정한다.
 * - 각 페이지 metadata에서 `...canonical("/naming/english")` 형태로 사용한다.
 */

export const SITE_URL = "https://irumlab.com";
export const SITE_NAME = "이룸랩 (Irum Lab)";

/** 경로를 실제 서빙 형태(끝 슬래시 포함)의 절대 URL로 변환한다. */
export function absoluteUrl(path = "/"): string {
    if (!path || path === "/") return `${SITE_URL}/`;
    const trimmed = path.replace(/^\/+/, "").replace(/\/+$/, "");
    return `${SITE_URL}/${trimmed}/`;
}

/** metadata에 그대로 펼쳐 쓰는 캐노니컬 설정 */
export function canonical(path = "/"): { alternates: { canonical: string } } {
    return { alternates: { canonical: absoluteUrl(path) } };
}

/**
 * 동적 결과·결제·분석 페이지용 robots 설정.
 * 색인은 막고(중복·씬 콘텐츠 방지) 내부 링크 추적은 허용한다.
 */
export const NOINDEX_FOLLOW = { index: false, follow: true } as const;
