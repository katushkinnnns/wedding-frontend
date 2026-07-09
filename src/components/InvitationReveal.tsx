import type { ReactNode } from 'react';

type InvitationRevealProps = {
  children: ReactNode;
};

/** Обёртка секций — анимация появления через FadeIn при скролле */
export const InvitationReveal = ({ children }: InvitationRevealProps) => <>{children}</>;

export const RevealBlock = ({ children }: { children: ReactNode }) => <div>{children}</div>;
