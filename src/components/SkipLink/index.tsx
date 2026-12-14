'use client';

import styled from 'styled-components';

export const SkipLink = styled.a.attrs({ href: '#conteudo' })`
  position: absolute;
  left: ${({ theme }) => theme.spacing.s};
  top: -100px;
  z-index: 100;
  padding: ${({ theme }) => `${theme.spacing['2xs']} ${theme.spacing.s}`};
  background: ${({ theme }) => theme.color.background.accent};
  color: ${({ theme }) => theme.color.text.invert};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-weight: 700;
  text-decoration: none;

  &:focus {
    top: ${({ theme }) => theme.spacing.s};
    color: ${({ theme }) => theme.color.text.invert};
  }
`;
