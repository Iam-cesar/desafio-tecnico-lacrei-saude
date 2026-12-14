import styled from 'styled-components';

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.s};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.m};
  background: ${({ theme }) => theme.color.background.default};
  border: 1px solid ${({ theme }) => theme.color.border.divider};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  transition: box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover,
  &:focus-within {
    border-color: ${({ theme }) => theme.color.border.hover};
    box-shadow: ${({ theme }) => theme.shadow.md};
  }
`;

export const Head = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.s};
  align-items: center;
`;

export const Avatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: ${({ theme }) => theme.primitives.emerald[20]};
  color: ${({ theme }) => theme.color.text.pressed};
  font-weight: 800;
  font-size: 20px;
`;

export const Name = styled.h3`
  font-size: ${({ theme }) => theme.typography.text.xlHigh.size};
  font-weight: 700;
  line-height: 1.3;
`;

export const Meta = styled.p`
  font-size: ${({ theme }) => theme.typography.text.sm.size};
  color: ${({ theme }) => theme.color.text.body};
`;

export const Tags = styled.ul`
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing['2xs']};
`;

export const Tag = styled.li`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing['3xs']};
  padding: ${({ theme }) => `${theme.spacing['3xs']} ${theme.spacing.xs}`};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.background.accentSubtle};
  color: ${({ theme }) => theme.color.text.pressed};
  font-size: ${({ theme }) => theme.typography.text.sm.size};
  font-weight: 600;

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const Footer = styled.div`
  margin-top: auto;
`;
