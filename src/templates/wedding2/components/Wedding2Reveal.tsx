import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import styled from 'styled-components';

const Block = styled(motion.div)`
  width: 100%;
`;

type Wedding2RevealProps = {
  children: ReactNode;
};

export const Wedding2Reveal = ({ children }: Wedding2RevealProps) => (
  <Block
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.18 }}
    transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
  >
    {children}
  </Block>
);
