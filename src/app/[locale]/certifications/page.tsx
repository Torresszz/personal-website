import { useTranslations } from "next-intl";

import { credentials } from "@/data/credentials";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { CredentialCard } from "@/components/credentials/credential-card";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("certifications");

export default function CertificationsPage() {
  const t = useTranslations("Credentials");

  const certifications = credentials.filter(
    (credential) => credential.type === "certification",
  );

  const recognitions = credentials.filter(
    (credential) => credential.type === "recognition",
  );

  return (
    <main className="flex-1 bg-background py-16 sm:py-20">

      <Container size="wide">

        <SectionHeading
          as="h1"
          title={t("title")}
          description={t("description")}
          className="mb-12"
        />

        {/* Professional certifications */}

        {certifications.length > 0 && (
          <section className="mb-12">

            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              {t("certifications")}
            </h2>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

              {certifications.map((credential) => (
                <CredentialCard
                  key={credential.id}
                  credential={credential}
                />
              ))}

            </div>

          </section>
        )}

        {/* Academic and institutional recognitions */}

        {recognitions.length > 0 && (
          <section>

            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              {t("recognitions")}
            </h2>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

              {recognitions.map((credential) => (
                <CredentialCard
                  key={credential.id}
                  credential={credential}
                />
              ))}

            </div>

          </section>
        )}

      </Container>

    </main>
  );
}