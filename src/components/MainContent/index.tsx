'use client';

import React from 'react';
import { Main } from '@/components/MainContent/styles';

export function MainContent({ children }: { children: React.ReactNode }) {
  return (
    <Main id="conteudo" tabIndex={-1}>
      <span id="topo" tabIndex={-1} className="sr-only">
        Início do conteúdo
      </span>
      {children}
    </Main>
  );
}
