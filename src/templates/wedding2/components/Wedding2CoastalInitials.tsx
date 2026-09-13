import styled from 'styled-components';

type Wedding2CoastalInitialsProps = {
  coupleNames: string;
};

const Names = styled.p`
  margin: 0;
  max-width: min(100%, 22rem);
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: clamp(2.4rem, 11vw, 4.25rem);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: 0.02em;
  text-align: center;
  color: ${({ theme }) => theme.colors.deep};
  text-shadow:
    0 1px 0 rgba(255, 255, 255, 0.75),
    0 2px 8px rgba(255, 255, 255, 0.45),
    0 4px 18px rgba(15, 40, 64, 0.2);
  overflow-wrap: anywhere;
`;

export const Wedding2CoastalInitials = ({ coupleNames }: Wedding2CoastalInitialsProps) => {
  const names = coupleNames.trim();
  if (!names) {
    return null;
  }

  return <Names aria-label={`Имена пары: ${names}`}>{names}</Names>;
};
