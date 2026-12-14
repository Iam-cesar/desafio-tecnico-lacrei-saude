'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { ArrowLeftIcon, MailIcon } from '@/components/icons';
import type { Professional } from '@/lib/types';
import { Top, Breadcrumb, Title, Sub, Layout, Box, Dl, Notice, Actions } from '@/views/ProfessionalView/styles';

export function ProfessionalView({ professional: p }: { professional: Professional }) {
  const [requested, setRequested] = useState(false);

  return (
    <>
      <Top>
        <Container>
          <Breadcrumb aria-label="Trilha de navegação">
            <ol>
              <li>
                <Link href="/">Início</Link>
              </li>
              <li>
                <Link href="/busca">Buscar atendimento</Link>
              </li>
              <li aria-current="page">{p.name}</li>
            </ol>
          </Breadcrumb>
          <Title>{p.name}</Title>
          <Sub>
            {p.specialty} · {p.pronouns}
          </Sub>
        </Container>
      </Top>

      <Container>
        <Layout>
          <Box aria-labelledby="sobre-titulo">
            <h2 id="sobre-titulo">Sobre</h2>
            <p>{p.about}</p>
          </Box>

          <Box aria-labelledby="atendimento-titulo">
            <h2 id="atendimento-titulo">Atendimento</h2>
            <Dl>
              <dt>Registro</dt>
              <dd>{p.council}</dd>
              <dt>Local</dt>
              <dd>
                {p.city} – {p.state}
              </dd>
              <dt>Modalidade</dt>
              <dd>{p.modality.map((m) => (m === 'online' ? 'Online' : 'Presencial')).join(' e ')}</dd>
              <dt>Valor</dt>
              <dd>{p.price}</dd>
              <dt>Convênio</dt>
              <dd>{p.acceptsHealthPlan ? 'Aceita' : 'Não aceita'}</dd>
              <dt>Idiomas</dt>
              <dd>{p.languages.join(', ')}</dd>
            </Dl>

            <Actions style={{ marginTop: 24 }}>
              <Button
                icon={<MailIcon />}
                fullWidth
                onClick={() => setRequested(true)}
                disabled={requested}
                aria-describedby={requested ? 'contato-ok' : undefined}
              >
                {requested ? 'Contato solicitado' : 'Solicitar contato'}
              </Button>
              <Button href="/busca" variant="secondary" fullWidth icon={<ArrowLeftIcon />}>
                Voltar para a busca
              </Button>
            </Actions>

            <div role="status" aria-live="polite">
              {requested && (
                <Notice id="contato-ok">
                  Pedido enviado! (simulação) A pessoa profissional entrará em contato.
                </Notice>
              )}
            </div>
          </Box>
        </Layout>
      </Container>
    </>
  );
}
