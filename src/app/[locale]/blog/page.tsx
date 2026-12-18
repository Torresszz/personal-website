import { useTranslations } from "next-intl";

import { posts } from "@/data/posts";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BlogCard } from "@/components/blog/blog-card";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("blog");
  
export default function BlogPage() {
  const t = useTranslations("Blog");

  const sortedPosts = [...posts].sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt),
  );

  return (
    <main className="flex-1 bg-background py-16 sm:py-20">

      <Container size="wide">

        <SectionHeading
          as="h1"
          title={t("title")}
          description={t("description")}
          className="mb-10"
        />

        {sortedPosts.length > 0 ? (

          <div className="grid gap-4 md:grid-cols-2">

            {sortedPosts.map((post) => (
              <BlogCard
                key={post.slug}
                post={post}
              />
            ))}

          </div>

        ) : (

          <p className="text-muted-foreground">
            {t("noArticles")}
          </p>

        )}

      </Container>

    </main>
  );
}