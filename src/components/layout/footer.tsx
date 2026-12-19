import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { BrandIcon } from "@/components/shared/brand-icons";
import { getTranslations } from "next-intl/server";

import { siteConfig } from "@/config/site";

import { Container } from "@/components/shared/container";
import { Separator } from "@/components/ui/separator";
import { buttonStyles } from "@/components/ui/button";

export async function Footer() {
  const t = await getTranslations("Footer");
  const home = await getTranslations("Home");
  const common = await getTranslations("Common");

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <Container size="wide" className="py-8">

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div className="flex flex-col gap-1">
            <p className="font-semibold text-foreground">
              {siteConfig.name}
            </p>

            <p className="text-sm text-muted-foreground">
              {home("degree")}
            </p>

            <p className="text-xs text-muted-foreground">
              {siteConfig.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">

            <a
              href={siteConfig.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                variant: "outline",
                size: "sm",
              })}
            >
              {common("professionalPortfolio")}
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={buttonStyles({
                variant: "ghost",
                size: "icon",
              })}
            >
              <BrandIcon icon={siGithub} />
            </a>

            {siteConfig.links.linkedin && (
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={buttonStyles({
                  variant: "ghost",
                  size: "sm",
                })}
              >
                LinkedIn
              </a>
            )}

            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className={buttonStyles({
                variant: "ghost",
                size: "icon",
              })}
            >
              <Mail />
            </a>

          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row">

          <p>
            © {siteConfig.copyright.startYear}{" "}
            {siteConfig.copyright.owner}. {t("rights")}
          </p>

          <p>
            {t("builtWith")}
          </p>

        </div>

      </Container>
    </footer>
  );
}