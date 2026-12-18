import { ContactSection } from "@/components/sections/contact-section";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("contact");
  
export default function ContactPage() {
  return (
    <div className="flex-1">

      <ContactSection fullPage />

    </div>
  );
}