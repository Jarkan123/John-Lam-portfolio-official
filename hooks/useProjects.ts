import { PROJECTS } from '../constants';

/** Projects come straight from constants.ts, so every visitor sees the same list. */
export const useProjects = () => ({ projects: PROJECTS });
