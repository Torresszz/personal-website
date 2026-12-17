
export type LocalizedText = {
  en: string;
  es: string;
};

export type ProfessionalProfile = {
  fullName: string;
  username: string;
  headline: LocalizedText;
  degree: LocalizedText;
  institution: string;
  location: LocalizedText;
  professionalInterests: LocalizedText[];
  links: {
    github: string;
    portfolio: string;
    linkedin?: string;
    email: string;
  };
};
