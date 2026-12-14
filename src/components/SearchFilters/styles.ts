import styled from 'styled-components';

export const Form = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.spacing.s};
  padding: ${({ theme }) => theme.spacing.m};
  background: ${({ theme }) => theme.color.background.default};
  border: 1px solid ${({ theme }) => theme.color.border.divider};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: 2fr 1fr 1fr;
    align-items: end;
  }
  ${({ theme }) => theme.media.desktop} {
    grid-template-columns: 2fr 1fr 1fr auto;
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing['3xs']};
`;

export const Label = styled.label`
  font-size: ${({ theme }) => theme.typography.text.smHigh.size};
  font-weight: 700;
  color: ${({ theme }) => theme.color.text.heading};
`;

const inputStyles = `
  width: 100%;
  min-height: 48px;
  padding: 0 12px;
  border-radius: 8px;
  background: #fff;
`;

export const Input = styled.input`
  ${inputStyles}
  border: 1px solid ${({ theme }) => theme.color.border.subtle};
  &:hover {
    border-color: ${({ theme }) => theme.color.border.hover};
  }
`;

const chevronDown = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${color}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>`,
  )}")`;

export const Select = styled.select`
  ${inputStyles}
  appearance: none;
  padding-right: 40px;
  background-image: ${({ theme }) => chevronDown(theme.color.text.body)};
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px;
  border: 1px solid ${({ theme }) => theme.color.border.subtle};
  &:hover {
    border-color: ${({ theme }) => theme.color.border.hover};
  }
`;

export const ClearWrap = styled.div`
  & > * {
    width: 100%;
  }

  ${({ theme }) => theme.media.tablet} {
    grid-column: 1 / -1;
    justify-self: end;

    & > * {
      width: auto;
    }
  }
  ${({ theme }) => theme.media.desktop} {
    grid-column: auto;
  }
`;
