'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import {
  ChevronUpIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
} from '@/components/icons';
import {
  BackToTop,
  Bottom,
  Divider,
  FooterLink, IconLink,
  Inner, Legal,
  LinkList,
  Social,
  Top,
  Wrapper
} from "@/components/Footer/styles";

export const FOOTER_LINKS = [
  { href: '/', label: 'Lacrei Saúde' },
  { href: '/busca', label: 'Pessoas Profissionais' },
  { href: '/#privacidade', label: 'Política de Privacidade' },
  { href: '/#termos', label: 'Termos de Uso' },
];

export const SOCIAL_LINKS = [
  {
    href: 'https://www.facebook.com/lacreisaude',
    label: 'Facebook site externo - abrirá uma nova janela',
    Icon: FacebookIcon,
  },
  {
    href: 'https://www.instagram.com/lacrei.saude',
    label: 'Instagram site externo - abrirá uma nova janela',
    Icon: InstagramIcon,
  },
  {
    href: 'https://www.linkedin.com/company/lacrei',
    label: 'LinkedIn site externo - abrirá uma nova janela',
    Icon: LinkedinIcon,
  },
  {
    href: 'mailto:contato@lacreisaude.com.br',
    label: 'E-mail - abrirá seu aplicativo de e-mail para escrever à Lacrei Saúde',
    Icon: MailIcon,
  },
];



export function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('topo')?.focus();
  };

  return (
    <Wrapper>
      <Inner>
        <Top>
          <Link href="/" aria-label="Lacrei Saúde – página inicial">
            <Logo height={48} />
          </Link>
          <nav aria-label="Links institucionais">
            <LinkList role="list">
              {FOOTER_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </LinkList>
          </nav>
          <BackToTop type="button" onClick={scrollToTop} aria-label="Voltar ao topo da página">
            <ChevronUpIcon />
          </BackToTop>
        </Top>

        <Divider />

        <Bottom>
          <Social role="list" aria-label="Redes sociais da Lacrei Saúde">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <IconLink
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <Icon />
                </IconLink>
              </li>
            ))}
          </Social>
          <Legal>
            Projeto de desafio técnico inspirado na Lacrei Saúde · Dados fictícios para
            demonstração.
          </Legal>
        </Bottom>
      </Inner>
    </Wrapper>
  );
}
