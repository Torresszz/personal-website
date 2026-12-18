import { useTranslations } from "next-intl";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

type PageTitle =
  | "about"
  | "experience"
  | "projects"
  | "certifications"
  | "blog"
  | "contact";

interface PagePlaceholderProps {
  titleKey: PageTitle;
}

export function PagePlaceholder({
  titleKey,
}: PagePlaceholderProps) {
  const navigation = useTranslations("Navigation");
  const common = useTranslations("Common");

  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>

        <SectionHeading
          as="h1"
          title={navigation(titleKey)}
          description={common("pageInProgress")}
        />

      </Container>
    </main>
  );
}