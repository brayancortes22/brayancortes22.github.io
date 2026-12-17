import type { Locale, ProjectItem } from '../types/portfolio';
import { PROJECTS_EN } from './projectsEn';
import { PROJECTS_ES } from './projectsEs';

export function getProjects(locale: Locale): ProjectItem[] {
  return locale === 'en' ? PROJECTS_EN : PROJECTS_ES;
}
