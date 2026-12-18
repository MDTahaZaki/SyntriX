export type DomainId = "cybersecurity" | "agentic-ai";

export type RegistrationStep =
  | "domain"
  | "team-form"
  | "idea-screening"
  | "success";

export interface TeamMember {
  name: string;
  email: string;
  phone: string;
}

export interface TeamData {
  teamName: string;
  college: string;
  is_inhouse: boolean;
  state: string;
  district: string;
  leadName: string;
  leadEmail: string;
  leadPhone: string;
  members: TeamMember[];
}

export interface IdeaScreeningData {
  pptLink: string;
  videoLink: string;
}
