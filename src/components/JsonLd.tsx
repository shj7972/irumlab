import { HOME_FAQ_DATA } from "@/lib/home-faq";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export function EnglishNamingJsonLd() {
    const appData = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "영어 닉네임 제조기·생성기 - 이룸랩",
        url: "https://irumlab.com/naming/english",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "All",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "KRW",
        },
        description:
            "게임, 인스타그램, 유튜브 등 플랫폼별 맞춤 영어 닉네임을 AI가 즉시 제조해 드립니다. 무료 영어 닉네임 생성기.",
        inLanguage: "ko",
        keywords: "영어 닉네임 제조기, 영어 닉네임 생성기, 게임 영어 닉네임 제조기, 영어 이름 생성기",
    };

    const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
            {
                "@type": "Question",
                name: "영어 닉네임 제조기는 무료인가요?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "네, 완전 무료입니다. 회원가입 없이 플랫폼과 원하는 스타일을 선택하면 AI가 즉시 영어 닉네임을 생성해 드립니다.",
                },
            },
            {
                "@type": "Question",
                name: "게임용 영어 닉네임은 어떻게 만드나요?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "플랫폼을 '게임'으로 선택하고 원하는 스타일(강렬한/감성적/귀여운)과 키워드를 입력하면 롤, 배그, 발로란트 등 게임에 어울리는 영어 닉네임을 제조해 드립니다.",
                },
            },
            {
                "@type": "Question",
                name: "인스타그램 영어 닉네임도 만들 수 있나요?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "네, 인스타그램 플랫폼을 선택하면 감성적이고 세련된 인스타그램용 영어 이름을 생성해 드립니다.",
                },
            },
            {
                "@type": "Question",
                name: "영어 닉네임 생성 결과는 몇 개나 받을 수 있나요?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "AI가 조건에 맞는 영어 닉네임을 여러 개 추천해 드리므로, 가장 마음에 드는 것을 선택하시면 됩니다.",
                },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(appData) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
            />
        </>
    );
}

export function OrganizationJsonLd() {
    const data = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "이룸랩 (Irum Lab)",
        url: "https://irumlab.com",
        logo: "https://irumlab.com/og-image.png",
        description:
            "사주명리학 기반 정통 작명과 AI 브랜딩을 한 번에. 3분 만에 평생 불릴 최고의 이름을 만나보세요.",
        sameAs: [],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}

export function WebApplicationJsonLd() {
    const data = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "이룸랩 AI 작명소",
        url: "https://irumlab.com",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "All",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "KRW",
        },
        description:
            "사주명리학과 AI를 결합한 아기 작명, 영어 닉네임, 브랜드 네이밍 서비스",
        inLanguage: "ko",
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}

export function FAQJsonLd() {
    const data = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HOME_FAQ_DATA.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}

export function HowToJsonLd() {
    const data = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "영어 닉네임 만드는 방법",
        description:
            "AI 영어 닉네임 제조기를 이용해 나만의 게임·인스타그램·유튜브용 영어 닉네임을 무료로 만드는 방법",
        totalTime: "PT2M",
        estimatedCost: {
            "@type": "MonetaryAmount",
            currency: "KRW",
            value: "0",
        },
        step: [
            {
                "@type": "HowToStep",
                name: "플랫폼 선택",
                text: "영어 닉네임을 사용할 플랫폼을 선택합니다. 게임(롤, 배그, 발로란트), 인스타그램, 유튜브, 일반 중 하나를 고르세요.",
                position: 1,
            },
            {
                "@type": "HowToStep",
                name: "키워드 입력",
                text: "좋아하는 단어나 키워드를 입력합니다. 예: 고양이, 밤, 힙합 등 한글/영어 모두 가능합니다.",
                position: 2,
            },
            {
                "@type": "HowToStep",
                name: "스타일 선택",
                text: "원하는 닉네임 스타일을 선택합니다. 강렬한/쿨한, 감성적인, 귀여운/친근한, 재미/유니크 중 최대 2가지를 고를 수 있습니다.",
                position: 3,
            },
            {
                "@type": "HowToStep",
                name: "닉네임 생성",
                text: "'닉네임 생성하기' 버튼을 누르면 AI가 즉시 나만의 영어 닉네임을 여러 개 추천해 드립니다.",
                position: 4,
            },
            {
                "@type": "HowToStep",
                name: "닉네임 선택 및 공유",
                text: "마음에 드는 닉네임을 선택하고 복사하거나 공유할 수 있습니다.",
                position: 5,
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
    const data = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}

export interface BlogPostingJsonLdProps {
    headline: string;
    description: string;
    datePublished: string;
    dateModified: string;
    url: string;
    articleSection: string;
    keywords: string[];
}

export function BlogPostingJsonLd({
    headline,
    description,
    datePublished,
    dateModified,
    url,
    articleSection,
    keywords,
}: BlogPostingJsonLdProps) {
    const organization = {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
    };

    const data = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline,
        description,
        datePublished,
        dateModified,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
        },
        url,
        articleSection,
        keywords,
        inLanguage: "ko",
        author: organization,
        publisher: organization,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    );
}
