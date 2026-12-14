'use client';

import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { Wrap } from '@/views/NotFoundView/styles';

export function NotFoundView() {
  return (
    <Container>
      <Wrap>
        <h1>Página não encontrada</h1>
        <p>O endereço que você acessou não existe ou foi removido.</p>
        <Button href="/">Voltar para o início</Button>
      </Wrap>
    </Container>
  );
}
