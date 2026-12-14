'use client';

import React, { useEffect, useId, useState } from 'react';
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
  const navId = useId();

  useEffect(function closeMenuOnRouteChange() {
    setOpen(false);
  }, [pathname]);

  useEffect(function closeMenuOnEscape() {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <Bar>
      <Inner>
        <LogoLink href="/" aria-label="Lacrei Saúde – página inicial">
          <Logo height={40} />
        </LogoLink>

        <Nav id={navId} $open={open} aria-label="Navegação principal">
          <NavList role="list">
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
            type="button"
            aria-expanded={open}
            aria-controls={navId}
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
