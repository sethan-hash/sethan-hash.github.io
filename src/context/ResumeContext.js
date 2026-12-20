import { createContext, useContext } from 'react';

export const ResumeContext = createContext({
  openResume: () => {},
});

export function useResumeModal() {
  return useContext(ResumeContext);
}
