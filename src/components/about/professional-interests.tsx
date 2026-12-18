import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

import { profile } from "@/data/profile";
import { Link } from "@/i18n/navigation";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

export function ProfessionalInterests() {
  const currentLocale = useLocale();
  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("AboutPage");
  const common = useTranslations("Common");

  return (
    <section className="bg-background py-16 sm:py-20">
      <Container size="wide">

        <div className="flex flex-col items-start gap-6">

          <SectionHeading
            title={t("interestsTitle")}
            description={t("interestsDescription")}
          />

          <div className="flex flex-wrap gap-3">

            {profile.professionalInterests.map((interest) => (
              <Badge
                key={interest.en}
                variant="outline"
                className="px-4 py-2 text-sm"
              >
                {interest[locale]}
              </Badge>
            ))}

          </div>

          <Link
            href="/contact"
            className={buttonStyles({
              variant: "primary",
              size: "lg",
              className: "mt-2",
            })}
          >
            {common("contactMe")}

            <ArrowRight aria-hidden="true" />
          </Link>

        </div>

      </Container>
    </section>
  );
}