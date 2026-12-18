import { useLocale, useTranslations } from "next-intl";

import {
  Award,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";

import type { Credential } from "@/types/credential";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface CredentialCardProps {
  credential: Credential;
}

export function CredentialCard({
  credential,
}: CredentialCardProps) {
  const currentLocale = useLocale();
  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("Credentials");

  const CredentialIcon =
    credential.type === "certification"
      ? BadgeCheck
      : Award;

  return (
    <Card className="flex h-full flex-col gap-5 p-6 transition-colors duration-200 hover:border-primary/40">

      {/* Credential icon and category */}

      <div className="flex items-center justify-between gap-3">

        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <CredentialIcon
            className="size-6"
            aria-hidden="true"
          />

        </div>

        <Badge variant="outline">
          {t(credential.category)}
        </Badge>

      </div>

      {/* Credential information */}

      <div className="flex flex-col gap-2">

        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {credential.title[locale]}
        </h3>

        <p className="text-sm font-medium text-primary">
          {credential.organization[locale]}
        </p>

      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {credential.description[locale]}
      </p>

      {/* Evidence link */}

      <div className="mt-auto flex flex-col gap-4">

        <Separator />

        <a
          href={credential.evidenceUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("viewEvidenceLabel", {
            title: credential.title[locale],
          })}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          {t("viewEvidence")}

          <ArrowUpRight
            className="size-4"
            aria-hidden="true"
          />

        </a>

      </div>

    </Card>
  );
}