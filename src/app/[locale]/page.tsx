import { useTranslations } from "next-intl";
import { GitFork, Mail } from "lucide-react";

import { siteConfig } from "@/config/site";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <main className="flex flex-1 items-center py-16">
      <Container size="narrow">
        <div className="flex flex-col items-center gap-8 text-center">

          <Badge variant="primary">
            {t("degree")}
          </Badge>

          <SectionHeading
            as="h1"
            title="Ramón Torres Barajas"
            description={t("description")}
            align="center"
          />

          <p className="text-xl font-medium text-primary">
            {t("headline")}
          </p>

          <p className="text-sm text-muted-foreground">
            {t("interests")}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                variant: "primary",
              })}
            >
              <GitFork />
              GitHub
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className={buttonStyles({
                variant: "outline",
              })}
            >
              <Mail />
              Email
            </a>
          </div>

          <Separator className="max-w-xs" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>

        </div>
      </Container>
    </main>
  );
}