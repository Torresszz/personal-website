import type { Metadata } from "next";
import { Suspense } from "react";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { ArrowLeft } from "lucide-react";

import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";

import { posts, getPostBySlug } from "@/data/posts";
import { formatDate } from "@/lib/format-date";

import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
    createLocalizedAlternates,
    createSocialMetadata,
} from "@/lib/metadata";

interface BlogPostPageProps {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
}

export function generateStaticParams() {
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({
    params,
}: BlogPostPageProps): Promise<Metadata> {
    const { locale, slug } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return {
        title: post.title[locale],

        description: post.description[locale],

        alternates: createLocalizedAlternates(
            locale,
            `/blog/${post.slug}`,
        ),

        ...createSocialMetadata({
            locale,
            pathname: `/blog/${post.slug}`,
            title: post.title[locale],
            description: post.description[locale],
            publishedTime: post.publishedAt,
        }),
    };
}

async function BlogPostContent({
    params,
}: BlogPostPageProps) {
    const { locale, slug } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const t = await getTranslations({
        locale,
        namespace: "Blog",
    });

    return (
        <div className="flex-1 bg-background py-16 sm:py-20">

            <Container size="narrow">

                <Link
                    href="/blog"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover"
                >
                    <ArrowLeft
                        className="size-4"
                        aria-hidden="true"
                    />

                    {t("backToBlog")}
                </Link>

                <article className="flex flex-col gap-8">

                    {/* Article heading */}

                    <header className="flex flex-col gap-5">

                        <Badge variant="primary">
                            {post.category[locale]}
                        </Badge>

                        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                            {post.title[locale]}
                        </h1>

                        <p className="text-lg leading-relaxed text-muted-foreground">
                            {post.description[locale]}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">

                            <span>
                                {siteConfig.name}
                            </span>

                            <span aria-hidden="true">·</span>

                            <time dateTime={post.publishedAt}>
                                {formatDate(post.publishedAt, locale)}
                            </time>

                        </div>

                        <div className="flex flex-wrap gap-2">

                            {post.tags.map((tag) => (
                                <Badge key={tag} variant="outline">
                                    {tag}
                                </Badge>
                            ))}

                        </div>

                    </header>

                    <Separator />

                    {/* Article content */}

                    {post.sections.map((section, index) => (
                        <section
                            key={index}
                            className="flex flex-col gap-4"
                        >

                            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                                {section.title[locale]}
                            </h2>

                            {section.paragraphs.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className="text-base leading-relaxed text-muted-foreground"
                                >
                                    {paragraph[locale]}
                                </p>
                            ))}

                            {section.code && (
                                <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-5 text-sm leading-relaxed text-foreground">

                                    <code className="font-mono">
                                        {section.code}
                                    </code>

                                </pre>
                            )}

                        </section>
                    ))}

                </article>

            </Container>

        </div>
    );
}

function BlogPostFallback() {
    return (
        <div
            className="flex-1 bg-background py-16 sm:py-20"
            aria-busy="true"
        >
            <Container size="narrow">

                <div
                    className="flex animate-pulse flex-col gap-6 motion-reduce:animate-none"
                    aria-hidden="true"
                >

                    <div className="h-4 w-24 rounded-md bg-muted" />

                    <div className="h-10 w-3/4 rounded-md bg-muted" />

                    <div className="h-5 w-full rounded-md bg-muted" />

                    <div className="h-5 w-2/3 rounded-md bg-muted" />

                    <Separator />

                    <div className="h-6 w-1/3 rounded-md bg-muted" />

                    {Array.from({ length: 5 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-4 w-full rounded-md bg-muted"
                        />
                    ))}

                </div>

            </Container>
        </div>
    );
}

export default function BlogPostPage({
    params,
}: BlogPostPageProps) {
    return (
        <Suspense fallback={<BlogPostFallback />}>
            <BlogPostContent params={params} />
        </Suspense>
    );
}