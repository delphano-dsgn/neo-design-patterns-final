export interface ResumeModel {
  header: {
    name: string;
    title: string;
    contacts: string[];
  };
  summary: {
    text: string;
  };
  experience: {
    company: string;
    period: string;
    projects: {
      title: string;
      description: string;
      isRecent: boolean;
    }[];
  };
  education: {
    institution: string;
    degree: string;
    years: string;
  };
  skills: {
    categories: string[];
  };
}