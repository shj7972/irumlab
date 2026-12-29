import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog-data'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = "force-static";

/**
 * 사이트맵
 * - next.config.ts의 trailingSlash: true와 맞춰 모든 URL을 끝 슬래시 형태로 만든다.
 * - 정적 페이지는 매 빌드마다 lastmod가 바뀌지 않도록 실제 수정일을 명시한다.
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const blogPosts = getAllPosts().map((post) => ({
        url: absoluteUrl(`/blog/${post.slug}`),
        lastModified: new Date(post.updatedAt ?? post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    const staticPageDefs: {
        path: string;
        lastModified: string;
        changeFrequency: 'daily' | 'weekly' | 'monthly';
        priority: number;
    }[] = [
        { path: '/', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 1 },
        { path: '/naming', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
        { path: '/naming/brand', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
        { path: '/naming/english', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.95 },
        { path: '/naming/english/game', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
        { path: '/naming/english/instagram', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
        { path: '/naming/english/youtube', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
        { path: '/naming/compatibility', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
        { path: '/blog', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.75 },
        { path: '/about', lastModified: '2026-12-14', changeFrequency: 'monthly', priority: 0.5 },
        { path: '/contact', lastModified: '2026-12-14', changeFrequency: 'monthly', priority: 0.5 },
        { path: '/privacy', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.3 },
        { path: '/terms', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.3 },
    ];

    const staticPages = staticPageDefs.map((p) => ({
        url: absoluteUrl(p.path),
        lastModified: new Date(p.lastModified),
        changeFrequency: p.changeFrequency,
        priority: p.priority,
    }));

    return [...staticPages, ...blogPosts];
}
