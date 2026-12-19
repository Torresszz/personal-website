import { siGithub } from "simple-icons";
import { BrandIcon } from "@/components/shared/brand-icons";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { Brand } from "@/components/layout/brand";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

import { Container } from "@/components/shared/container";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

import { buttonStyles } from "@/components/ui/button";

export function Navbar() {
  return (
    <header
      className={cn(
        "sticky top-0 z-50",
        "border-b border-border",
        "bg-surface/90 backdrop-blur-md",
      )}
    >
      <Container size="wide">
        <div className="flex h-16 items-center justify-between gap-4">

          <Brand />

          <DesktopNavigation />

          <div className="flex shrink-0 items-center gap-3">

            <div className="hidden items-center gap-3 xl:flex">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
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
                className={cn(
                  buttonStyles({
                    variant: "ghost",
                    size: "sm",
                  }),
                  "hidden sm:inline-flex",
                )}
              >
                LinkedIn
              </a>
            )}

            <MobileNavigation />

          </div>
        </div>
      </Container>
    </header>
  );
}