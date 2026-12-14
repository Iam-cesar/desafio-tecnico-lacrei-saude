import styled from 'styled-components';

export const Header = styled.section`
  background: ${({ theme }) => theme.color.gradient.subtle};
  padding: ${({ theme }) => `${theme.spacing.xl} 0 ${theme.spacing.l}`};
`;

export const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.headline.base.size};
  line-height: ${({ theme }) => theme.typography.headline.base.lineHeight};
  ${({ theme }) => theme.media.desktop} {
    font-size: ${({ theme }) => theme.typography.headline.lg.size};
  }
`;

export const Lead = styled.p`
  margin: ${({ theme }) => `${theme.spacing['2xs']} 0 ${theme.spacing.m}`};
  font-size: ${({ theme }) => theme.typography.text.xl.size};
`;

export const Status = styled.p`
  margin: ${({ theme }) => `${theme.spacing.m} 0`};
  font-weight: 700;
  color: ${({ theme }) => theme.color.text.heading};
`;

export const Grid = styled.ul`
  display: grid;
  gap: ${({ theme }) => theme.spacing.m};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: repeat(2, 1fr);
  }
  ${({ theme }) => theme.media.desktop} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const Empty = styled.div`
  padding: ${({ theme }) => theme.spacing.l};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.background.info};
  color: ${({ theme }) => theme.color.text.body};
`;

export const ErrorBox = styled.div`
  padding: ${({ theme }) => theme.spacing.m};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.background.errorSubtle};
  color: ${({ theme }) => theme.color.text.error};
  font-weight: 700;
`;
