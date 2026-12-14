import styled from 'styled-components';

export const Top = styled.section`
  background: ${({ theme }) => theme.color.gradient.subtle};
  padding: ${({ theme }) => `${theme.spacing.m} 0 ${theme.spacing.xl}`};
`;

export const Breadcrumb = styled.nav`
  margin-bottom: ${({ theme }) => theme.spacing.m};
  ol {
    display: flex;
    flex-wrap: wrap;
    gap: ${({ theme }) => theme.spacing['2xs']};
    padding: 0;
    list-style: none;
    font-size: ${({ theme }) => theme.typography.text.sm.size};
  }
  li + li::before {
    content: '/';
    margin-right: ${({ theme }) => theme.spacing['2xs']};
    color: ${({ theme }) => theme.color.text.body};
  }
`;

export const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.headline.base.size};
  line-height: ${({ theme }) => theme.typography.headline.base.lineHeight};
`;

export const Sub = styled.p`
  margin-top: ${({ theme }) => theme.spacing['2xs']};
  font-size: ${({ theme }) => theme.typography.text.xl.size};
`;

export const Layout = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.l};
  margin-top: ${({ theme }) => theme.spacing.xl};

  ${({ theme }) => theme.media.desktop} {
    grid-template-columns: 2fr 1fr;
    align-items: start;
  }
`;

export const Box = styled.section`
  padding: ${({ theme }) => theme.spacing.m};
  border: 1px solid ${({ theme }) => theme.color.border.divider};
  border-radius: ${({ theme }) => theme.radius.md};

  h2 {
    font-size: ${({ theme }) => theme.typography.text.xlHigh.size};
    margin-bottom: ${({ theme }) => theme.spacing.s};
  }
`;

export const Dl = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${({ theme }) => `${theme.spacing['2xs']} ${theme.spacing.m}`};
  margin: 0;

  dt {
    font-weight: 700;
    color: ${({ theme }) => theme.color.text.heading};
  }
  dd {
    margin: 0;
  }
`;

export const Notice = styled.p`
  margin-top: ${({ theme }) => theme.spacing.s};
  padding: ${({ theme }) => theme.spacing.s};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.background.accentSubtle};
  color: ${({ theme }) => theme.color.text.pressed};
  font-weight: 700;
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.s};
`;
