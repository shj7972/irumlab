import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog-data'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = "force-static";

/**
 * 사이트맵
 * - next.config.ts의 trailingSlash: true와 맞춰 모든 URL을 끝 슬래시 형태로 만든다.
 *   (사이트맵 URL과 실제 서빙 URL·캐노니컬이 어긋나면 서치콘솔에서 중복으로 잡힌다)
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const blogPosts = getAllPosts().map((post) => ({
        url: absoluteUrl(`/blog/${post.slug}`),
        lastModified: new Date(post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    const staticPageDefs: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly'; priority: number }[] = [
        { path: '/', changeFrequency: 'weekly', priority: 1 },
        { path: '/naming', changeFrequency: 'weekly', priority: 0.8 },
        { path: '/naming/brand', changeFrequency: 'weekly', priority: 0.8 },
        { path: '/naming/english', changeFrequency: 'daily', priority: 0.95 },
        { path: '/naming/english/game', changeFrequency: 'weekly', priority: 0.9 },
        { path: '/naming/english/instagram', changeFrequency: 'weekly', priority: 0.9 },
        { path: '/naming/english/youtube', changeFrequency: 'weekly', priority: 0.9 },
        { path: '/naming/compatibility', changeFrequency: 'weekly', priority: 0.8 },
        { path: '/blog', changeFrequency: 'weekly', priority: 0.7 },
        { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
        { path: '/contact', changeFrequency: 'monthly', priority: 0.5 },
        { path: '/privacy', changeFrequency: 'monthly', priority: 0.3 },
        { path: '/terms', changeFrequency: 'monthly', priority: 0.3 },
    ];

    const staticPages = staticPageDefs.map((p) => ({
        url: absoluteUrl(p.path),
        lastModified: new Date(),
        changeFrequency: p.changeFrequency,
        priority: p.priority,
    }));

    // 롱테일 가이드 페이지 (배치5~5-3 — 영어 닉네임 파생 검색어)
    const guideSlugs = [
        'cool-game-nickname',
        'random-game-nickname',
        'aesthetic-instagram-nickname',
        'cute-nickname-generator',
        'youtube-name-generator',
        'nickname-maker-site',
        // 배치5-2 (2026-09-14 확장)
        'kakaotalk-english-name',
        'lol-nickname-english-cool',
        'battleground-english-nickname',
        'funny-instagram-nickname',
        'company-english-name-generator',
        'aesthetic-cute-nickname',
        // 배치5-3 (2026-09-22 확장)
        'valorant-english-nickname',
        'minecraft-english-nickname',
        'discord-english-name',
        'couple-english-nickname',
        'boy-english-nickname',
        'girl-english-nickname',
    ];

    const guidePages = guideSlugs.map((slug) => ({
        url: absoluteUrl(`/naming/english/guide/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    return [...staticPages, ...guidePages, ...blogPosts];
}
