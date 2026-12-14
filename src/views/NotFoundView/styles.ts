import styled from 'styled-components';

export const Wrap = styled.div`
  padding: ${({ theme }) => `${theme.spacing.layoutL} 0`};
  text-align: center;

  h1 {
    font-size: ${({ theme }) => theme.typography.headline.sm.size};
    margin-bottom: ${({ theme }) => theme.spacing.s};

    ${({ theme }) => theme.media.tablet} {
      font-size: ${({ theme }) => theme.typography.headline.base.size};
    }
  }
  p {
    margin-bottom: ${({ theme }) => theme.spacing.l};
  }
`;
