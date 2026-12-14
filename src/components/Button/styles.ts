import type {ButtonSize, ButtonVariant} from "@/components/Button/index";

import Link from 'next/link';
import styled, {css} from 'styled-components';

interface StyleProps {
    $variant: ButtonVariant;
    $size: ButtonSize;
    $fullWidth: boolean;
}

const variants = {
    primary: css`
        background: ${({theme}) => theme.color.background.accent};
        color: ${({theme}) => theme.color.text.invert};
        border-color: ${({theme}) => theme.color.background.accent};

        box-shadow: ${({theme}) => theme.shadow.sm};

        &:hover {
            background: ${({theme}) => theme.color.background.accentHover};
            border-color: ${({theme}) => theme.color.background.accentHover};
            color: ${({theme}) => theme.color.text.invert};
        }

        &:active {
            background: ${({theme}) => theme.color.background.accentPressed};
            border-color: ${({theme}) => theme.color.background.accentPressed};
        }
    `,
    secondary: css`
        background: ${({theme}) => theme.color.background.default};
        color: ${({theme}) => theme.color.text.accent};
        border-color: ${({theme}) => theme.color.border.accent};

        &:hover {
            background: ${({theme}) => theme.primitives.emerald[20]};
            color: ${({theme}) => theme.color.text.pressed};
        }

        &:active {
            background: ${({theme}) => theme.color.background.successPressed};
            color: ${({theme}) => theme.color.text.pressed};
        }
    `,
    tertiary: css`
        background: transparent;
        color: ${({theme}) => theme.color.text.accent};
        border-color: transparent;

        &:hover {
            background: ${({theme}) => theme.color.background.accentSubtle};
            color: ${({theme}) => theme.color.text.hover};
        }

        &:active {
            background: ${({theme}) => theme.primitives.emerald[20]};
            color: ${({theme}) => theme.color.text.pressed};
        }
    `,
};

const base = css<StyleProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${({theme}) => theme.spacing['2xs']};

    min-height: ${({$size}) => ($size === 'md' ? '48px' : '40px')};
    padding: 0 ${({theme, $size}) => ($size === 'md' ? theme.spacing.m : theme.spacing.s)};
    width: ${({$fullWidth}) => ($fullWidth ? '100%' : 'auto')};

    border: 2px solid transparent;
    border-radius: ${({theme}) => theme.radius.sm};

    font-size: ${({theme, $size}) =>
            $size === 'md' ? theme.typography.text.xlHigh.size : theme.typography.text.baseHigh.size};
    font-weight: 700;
    line-height: 1;
    text-decoration: none;
    cursor: pointer;

    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;

    ${({$variant}) => variants[$variant]}
    &:focus-visible {
        outline: 2px solid ${({theme}) => theme.color.border.focus};
        outline-offset: 2px;
    }

    &:disabled,
    &[aria-disabled='true'] {
        cursor: not-allowed;
        background: ${({theme, $variant}) =>
                $variant === 'tertiary' ? 'transparent' : theme.color.background.disabled};

        color: ${({theme}) => theme.color.text.disabled};
        border-color: ${({theme, $variant}) =>

                $variant === 'secondary' ? theme.color.border.disabled : 'transparent'};
        box-shadow: none;
    }

    svg {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
    }
`;

export const StyledButton = styled.button<StyleProps>`
    ${base}
`;

export const StyledLink = styled(Link)<StyleProps>`
    ${base}
`;