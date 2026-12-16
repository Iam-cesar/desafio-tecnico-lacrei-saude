'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/Button';
import { CloseIcon, MenuIcon, SearchIcon } from '@/components/icons';
import { Bar, Inner, LogoLink, Nav, NavList, NavLink, Actions, DesktopOnly, MenuToggle } from '@/components/Header/styles';

export const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/busca', label: 'Buscar atendimento' },
  { href: '/#como-funciona', label: 'Como funciona' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(function closeMenuOnRouteChange() {
    setOpen(false);
  }, [pathname]);

  useEffect(function closeMenuOnEscape() {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(function openMenuWhenSkipLinkTargetsIt() {
    const reveal = () => {
      setOpen(true);
      requestAnimationFrame(() => navRef.current?.focus());
    };
    const onHashChange = () => window.location.hash === '#menu' && reveal();
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href="#menu"]')) reveal();
    };
    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onClick);
    return function removeSkipLinkListeners() {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <Bar>
      <Inner>
        <LogoLink href="/" aria-label="Lacrei Saúde – página inicial">
          <Logo height={40} />
        </LogoLink>

        <Nav id="menu" ref={navRef} tabIndex={-1} $open={open} aria-label="Navegação principal">
          <NavList>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <NavLink href={href} aria-current={pathname === href ? 'page' : undefined}>
                  {label}
                </NavLink>
              </li>
            ))}
          </NavList>
        </Nav>

        <Actions>
          <DesktopOnly>
            <Button href="/busca" variant="secondary" size="sm" icon={<SearchIcon />}>
              Encontrar profissional
            </Button>
          </DesktopOnly>
          <MenuToggle
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </MenuToggle>
        </Actions>
      </Inner>
    </Bar>
  );
}
