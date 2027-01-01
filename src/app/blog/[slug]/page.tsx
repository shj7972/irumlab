import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { getPostBySlug, getAllPosts, getRelatedPosts, getToolCtaForPost } from "@/lib/blog-data";
import { Calendar, Clock, ArrowLeft, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import { canonical, absoluteUrl } from "@/lib/seo";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
    return getAllPosts().map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.description,
        keywords: post.tags,
        ...canonical(`/blog/${post.slug}`),
        openGraph: {
            title: `${post.title} | 이룸랩`,
            description: post.description,
            url: absoluteUrl(`/blog/${post.slug}`),
            type: "article",
            publishedTime: post.date,
            modifiedTime: post.updatedAt ?? post.date,
        },
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const relatedPosts = getRelatedPosts(slug, 3);
    const toolCta = getToolCtaForPost(post);
    const postUrl = absoluteUrl(`/blog/${post.slug}`);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <BlogPostingJsonLd
                headline={post.title}
                description={post.description}
                datePublished={post.date}
                dateModified={post.updatedAt ?? post.date}
                url={postUrl}
                articleSection={post.category}
                keywords={post.tags}
            />
            <BreadcrumbJsonLd
                items={[
                    { name: "홈", url: absoluteUrl("/") },
                    { name: "작명 블로그", url: absoluteUrl("/blog") },
                    { name: post.title, url: postUrl },
                ]}
            />
            <Header />
            <main className="flex-1">
                {/* Article Header */}
                <section className="bg-brand-navy text-white px-6 py-10 rounded-b-3xl">
                    <div className="max-w-2xl mx-auto">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-1 text-blue-200 text-xs mb-4 hover:text-white transition-colors"
                        >
                            <ArrowLeft size={12} />
                            <span>블로그 목록</span>
                        </Link>

                        <span className="inline-block px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-brand-gold text-[10px] font-bold mb-3">
                            {post.category}
                        </span>

                        <h1 className="text-2xl font-serif font-bold leading-snug mb-4">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 text-blue-200 text-xs">
                            <div className="flex items-center gap-1">
                                <Calendar size={12} />
                                <span>작성 {post.date}</span>
                            </div>
                            {post.updatedAt && (
                                <div className="flex items-center gap-1">
                                    <span>수정 {post.updatedAt}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-1">
                                <Clock size={12} />
                                <span>{post.readingTime}분 읽기</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Article Content */}
                <article className="px-5 py-8 max-w-2xl mx-auto">
                    <div
                        className="prose prose-sm max-w-none
                            [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:font-serif
                            [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-gray-800 [&_h3]:mt-6 [&_h3]:mb-3
                            [&_p]:text-gray-600 [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:text-sm
                            [&_ul]:space-y-2 [&_ul]:mb-4 [&_ul]:pl-5
                            [&_ol]:space-y-2 [&_ol]:mb-4 [&_ol]:pl-5
                            [&_li]:text-sm [&_li]:text-gray-600 [&_li]:leading-relaxed
                            [&_strong]:text-gray-900
                            [&_a]:text-brand-navy [&_a]:underline
                        "
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Tags */}
                    <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Topic-matched Tool CTA */}
                    <div className="mt-8 bg-gradient-to-br from-brand-navy to-blue-900 text-white rounded-2xl p-6 text-center">
                        <Sparkles size={24} className="mx-auto mb-3 text-brand-gold" />
                        <h3 className="font-bold text-lg mb-2">{toolCta.title}</h3>
                        <p className="text-blue-200 text-sm mb-4">
                            {toolCta.description}
                        </p>
                        <Link
                            href={toolCta.href}
                            className="inline-flex items-center gap-2 bg-brand-gold text-brand-navy font-bold py-3 px-6 rounded-xl text-sm hover:bg-yellow-400 transition-colors"
                        >
                            <Sparkles size={16} />
                            <span>{toolCta.buttonLabel}</span>
                        </Link>
                    </div>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <div className="mt-10">
                            <h3 className="font-bold text-gray-900 mb-4">관련 글</h3>
                            <div className="space-y-3">
                                {relatedPosts.map(p => (
                                    <Link
                                        key={p.slug}
                                        href={`/blog/${p.slug}`}
                                        className="block bg-white rounded-xl p-4 border border-gray-100 hover:border-brand-navy/20 transition-all"
                                    >
                                        <span className="text-[10px] text-brand-navy font-bold bg-blue-50 px-2 py-0.5 rounded-full">
                                            {p.category}
                                        </span>
                                        <h4 className="font-bold text-gray-900 text-sm mt-2 leading-snug">
                                            {p.title}
                                        </h4>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </article>
            </main>
        </div>
    );
}
