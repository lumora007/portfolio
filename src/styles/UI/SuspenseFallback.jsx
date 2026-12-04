import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const LoadingLine = styled(motion.div)`
  width: 12rem;
  height: 1px;
  background-color: #e5483d;
  transform-origin: left center;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.6rem;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
`;

const SuspenseFallback = () => {
  return (
    <LoadingContainer role='status'>
      <LoadingLine
        animate={{ scaleX: [0, 1, 0], originX: [0, 0, 1] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
      />
      <span>Loading · 読み込み中</span>
    </LoadingContainer>
  );
};

export default SuspenseFallback;
