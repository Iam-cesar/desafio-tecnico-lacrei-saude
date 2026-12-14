import Link from "next/link";
import styled from 'styled-components';

export const Wrapper = styled.footer`
  background: ${({ theme }) => theme.color.background.default};
  border-top: 1px solid ${({ theme }) => theme.color.border.divider};
  margin-top: ${({ theme }) => theme.spacing.layoutL};
`;

export const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.l} ${theme.spacing.s} ${theme.spacing.m}`};

  ${({ theme }) => theme.media.tablet} {
    padding: ${({ theme }) => `${theme.spacing.l} ${theme.spacing.l} ${theme.spacing.m}`};
  }
`;

export const Top = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.m};
  padding-bottom: ${({ theme }) => theme.spacing.m};

  ${({ theme }) => theme.media.desktop} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const LinkList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing['2xs']};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: row;
    flex-wrap: wrap;
    gap: ${({ theme }) => theme.spacing.m};
  }
`;

export const FooterLink = styled(Link)`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing['3xs']} 0;
  color: ${({ theme }) => theme.color.text.body};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.color.text.accent};
    text-decoration: underline;
  }
`;

export const Divider = styled.hr`
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.color.border.divider};
  margin: 0;
`;

export const Bottom = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.s};
  padding-top: ${({ theme }) => theme.spacing.m};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const Social = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.spacing.s};
`;

export const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.color.text.accent};

  &:hover {
    background: ${({ theme }) => theme.color.background.accentSubtle};
    color: ${({ theme }) => theme.color.text.hover};
  }
`;

export const Legal = styled.p`
  font-size: ${({ theme }) => theme.typography.text.xs.size};
  color: ${({ theme }) => theme.color.text.body};
`;

export const BackToTop = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 2px solid ${({ theme }) => theme.color.border.accent};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.background.default};
  color: ${({ theme }) => theme.color.text.accent};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  cursor: pointer;
  align-self: flex-start;

  &:hover {
    background: ${({ theme }) => theme.primitives.emerald[20]};
  }
  &:active {
    background: ${({ theme }) => theme.primitives.emerald[30]};
  }
`;