import type { LocalizedText } from "@/types/profile";

export type CredentialType =
  | "certification"
  | "recognition";

export type CredentialCategory =
  | "academic"
  | "institutional"
  | "professional";

export type Credential = {
  id: string;

  title: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;

  type: CredentialType;
  category: CredentialCategory;

  evidenceUrl: string;
};