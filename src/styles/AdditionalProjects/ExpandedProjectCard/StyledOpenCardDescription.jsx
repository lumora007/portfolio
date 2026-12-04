import styled from 'styled-components';
import { motion } from 'framer-motion';
import { chip } from '../../UI/surface';

export const StyledOpenCardDescription = styled(motion.div)`
  & p {
    font-size: 1.55rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.surface.muted};
  }

  & ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 2.4rem;

    & li {
      ${chip};
    }
  }
`;
