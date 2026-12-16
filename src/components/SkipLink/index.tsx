'use client';

import React from 'react';
import { Link, List } from '@/components/SkipLink/styles';

const SHORTCUTS = [
  { href: '#conteudo', key: '1', label: 'Ir para o conteúdo' },
  { href: '#menu', key: '2', label: 'Ir para o menu' },
  { href: '#rodape', key: '3', label: 'Ir para o rodapé' },
];

export function SkipLink() {
  return (
    <List>
      {SHORTCUTS.map(({ href, key, label }) => (
        <li key={href}>
          <Link href={href} accessKey={key}>
            {label} [{key}]
          </Link>
        </li>
      ))}
    </List>
  );
}
