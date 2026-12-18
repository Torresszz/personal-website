import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

import type { BlogPost } from "@/types/blog";

import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/format-date";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({
  post,
}: BlogCardProps) {
  const currentLocale = useLocale();
  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("Blog");

  return (
    <Card className="flex h-full flex-col gap-5 p-6 transition-colors duration-200 hover:border-primary/40">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <Badge variant="primary">
          {post.category[locale]}
        </Badge>

        <time
          dateTime={post.publishedAt}
          className="text-xs text-muted-foreground"
        >
          {formatDate(post.publishedAt, locale)}
        </time>

      </div>

      <div className="flex flex-col gap-3">

        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {post.title[locale]}
        </h2>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {post.description[locale]}
        </p>

      </div>

      <div className="flex flex-wrap gap-2">

        {post.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
          >
            {tag}
          </Badge>
        ))}

      </div>

      <div className="mt-auto flex flex-col gap-4">

        <Separator />

        <Link
          href={`/blog/${post.slug}`}
          aria-label={t("readArticleLabel", {
            title: post.title[locale],
          })}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          {t("readArticle")}

          <ArrowRight
            className="size-4"
            aria-hidden="true"
          />

        </Link>

      </div>

    </Card>
  );
}