export interface SlideDefinition {
  id: string;
  number: string;
  label: string;
  subtitle: string;
}

export const PORTFOLIO_SLIDES: SlideDefinition[] = [
  { id: 'home', number: '01', label: 'Home', subtitle: 'Intro & About' },
  { id: 'projects', number: '02', label: 'Projects', subtitle: 'Systems & Thesis' },
  { id: 'skills', number: '03', label: 'Skills', subtitle: 'Stack & Experience' },
  { id: 'contact', number: '04', label: 'Contact', subtitle: 'Get in Touch' },
];
