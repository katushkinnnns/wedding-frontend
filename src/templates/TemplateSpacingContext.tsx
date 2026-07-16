import { createContext, useContext, type ReactNode } from 'react';

export type TemplateSpacing = {
  block: string;
  blockTight: string;
  heroTop: string;
  heroBottom: string;
  namesBottom: string;
  footer: string;
};

export const editorialSpacing: TemplateSpacing = {
  block: 'py-12',
  blockTight: 'py-6',
  heroTop: 'pt-10',
  heroBottom: 'pb-5',
  namesBottom: 'pb-5',
  footer: 'py-10',
};

export const wedding1Spacing: TemplateSpacing = {
  block: 'py-16',
  blockTight: 'py-8',
  heroTop: 'pt-12',
  heroBottom: 'pb-10',
  namesBottom: 'pb-8',
  footer: 'py-14',
};

export const eveningSpacing: TemplateSpacing = {
  block: 'py-16',
  blockTight: 'py-8',
  heroTop: 'pt-12',
  heroBottom: 'pb-10',
  namesBottom: 'pb-8',
  footer: 'py-14',
};

const TemplateSpacingContext = createContext<TemplateSpacing>(editorialSpacing);

type TemplateSpacingProviderProps = {
  value: TemplateSpacing;
  children: ReactNode;
};

export const TemplateSpacingProvider = ({ value, children }: TemplateSpacingProviderProps) => (
  <TemplateSpacingContext.Provider value={value}>{children}</TemplateSpacingContext.Provider>
);

export const useTemplateSpacing = () => useContext(TemplateSpacingContext);
