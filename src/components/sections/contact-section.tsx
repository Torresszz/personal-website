import { useTranslations } from "next-intl";

import {
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

import { siGithub } from "simple-icons";

import { siteConfig } from "@/config/site";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BrandIcon } from "@/components/shared/brand-icons";
import { buttonStyles } from "@/components/ui/button";

interface ContactSectionProps {
  fullPage?: boolean;
}

export function ContactSection({
  fullPage = false,
}: ContactSectionProps) {
  const t = useTranslations("Contact");

  return (
    <section className="bg-background py-16 sm:py-24">
      <Container size="narrow">

        <div className="flex flex-col items-center gap-8 text-center">

          <SectionHeading
            as={fullPage ? "h1" : "h2"}
            title={
              fullPage
                ? t("pageTitle")
                : t("title")
            }
            description={t("description")}
            align="center"
          />

          {/* Contact actions */}

          <div className="flex flex-wrap items-center justify-center gap-3">

            <a
              href={`mailto:${siteConfig.email}`}
              className={buttonStyles({
                variant: "primary",
                size: "lg",
              })}
            >
              <Mail aria-hidden="true" />

              {t("email")}
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
              })}
            >
              <BrandIcon icon={siGithub} />

              {t("github")}
            </a>

            {siteConfig.links.linkedin && (
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                })}
              >
                <ExternalLink aria-hidden="true" />

                {t("linkedin")}
              </a>
            )}

          </div>

          {/* Contact information */}

          <div className="flex flex-col items-center gap-3">

            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {siteConfig.email}
            </a>

            {fullPage && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">

                <MapPin
                  className="size-4"
                  aria-hidden="true"
                />

                <span>
                  {siteConfig.location}
                </span>

              </div>
            )}

          </div>

        </div>

      </Container>
    </section>
  );
}