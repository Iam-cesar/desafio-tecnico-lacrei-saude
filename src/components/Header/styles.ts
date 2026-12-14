import Link from 'next/link';
import styled from 'styled-components';

export const Bar = styled.header`
    position: sticky;
    top: 0;
    z-index: 50;
    background: ${({theme}) => theme.color.gradient.subtle};
    box-shadow: ${({theme}) => theme.shadow.header};
`;

export const Inner = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({theme}) => theme.spacing.m};
    max-width: ${({theme}) => theme.layout.maxWidth};
    margin: 0 auto;
    min-height: 72px;
    padding: ${({theme}) => `${theme.spacing.s} ${theme.spacing.s}`};

    ${({theme}) => theme.media.tablet} {
        padding: ${({theme}) => `${theme.spacing.m} ${theme.spacing.l}`};
    }
`;

export const LogoLink = styled(Link)`
    display: inline-flex;
    border-radius: ${({theme}) => theme.radius.xs};
`;

export const Nav = styled.nav<{ $open: boolean }>`
    display: ${({$open}) => ($open ? 'block' : 'none')};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: ${({theme}) => theme.color.background.default};
    box-shadow: ${({theme}) => theme.shadow.md};
    padding: ${({theme}) => theme.spacing.s};

    ${({theme}) => theme.media.desktop} {
        display: block;
        position: static;
        background: transparent;
        box-shadow: none;
        padding: 0;
    }
`;

export const NavList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: ${({theme}) => theme.spacing['3xs']};

    ${({theme}) => theme.media.desktop} {
        flex-direction: row;
        align-items: center;
        gap: ${({theme}) => theme.spacing.m};
    }
`;

export const NavLink = styled(Link)`
    display: block;
    padding: ${({theme}) => `${theme.spacing.xs} ${theme.spacing['2xs']}`};
    border-radius: ${({theme}) => theme.radius.xs};
    color: ${({theme}) => theme.color.text.body};
    font-weight: 600;
    text-decoration: none;

    &:hover {
        color: ${({theme}) => theme.color.text.accent};
        text-decoration: underline;
    }

    &[aria-current='page'] {
        color: ${({theme}) => theme.color.text.accent};
        font-weight: 700;
        text-decoration: underline;
        text-underline-offset: 6px;
        text-decoration-thickness: 2px;
    }
`;

export const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: ${({theme}) => theme.spacing['2xs']};
`;

export const DesktopOnly = styled.div`
    display: none;

    ${({theme}) => theme.media.tablet} {
        display: block;
    }
`;

export const MenuToggle = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border: 2px solid ${({theme}) => theme.color.border.accent};
    border-radius: ${({theme}) => theme.radius.sm};
    background: ${({theme}) => theme.color.background.default};
    color: ${({theme}) => theme.color.text.accent};
    cursor: pointer;

    &:hover {
        background: ${({theme}) => theme.color.background.accentSubtle};
    }

    ${({theme}) => theme.media.desktop} {
        display: none;
    }
`;
