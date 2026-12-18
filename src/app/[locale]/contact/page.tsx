import { ContactSection } from "@/components/sections/contact-section";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("contact");
  
export default function ContactPage() {
  return (
    <main className="flex-1">

      <ContactSection fullPage />

    </main>
  );
}