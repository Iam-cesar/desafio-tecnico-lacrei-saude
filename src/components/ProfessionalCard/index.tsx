'use client';

import React from 'react';
import type { Professional } from '@/lib/types';
import { Button } from '@/components/Button';
import { ArrowRightIcon, MapPinIcon, VideoIcon } from '@/components/icons';
import { Card, Head, Avatar, Name, Meta, Tags, Tag, Footer } from '@/components/ProfessionalCard/styles';

const initials = (name: string) =>
  name
    .replace(/^(Dr[ae]?\.?)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

export function ProfessionalCard({ professional }: { professional: Professional }) {
  const { id, name, pronouns, specialty, city, state, modality, council } = professional;
  const titleId = `prof-${id}-nome`;

  return (
    <Card aria-labelledby={titleId}>
      <Head>
        <Avatar aria-hidden="true">{initials(name)}</Avatar>
        <div>
          <Name id={titleId}>{name}</Name>
          <Meta>
            {specialty} · <span lang="pt-BR">{pronouns}</span>
          </Meta>
        </div>
      </Head>

      <Meta>{council}</Meta>

      <Tags aria-label="Informações de atendimento">
        <Tag>
          <MapPinIcon aria-hidden="true" />
          {city} – {state}
        </Tag>
        {modality.includes('online') && (
          <Tag>
            <VideoIcon aria-hidden="true" />
            Online
          </Tag>
        )}
        {modality.includes('presencial') && <Tag>Presencial</Tag>}
      </Tags>

      <Footer>
        <Button
          href={`/profissionais/${id}`}
          variant="secondary"
          size="sm"
          fullWidth
          icon={<ArrowRightIcon />}
          iconPosition="end"
          aria-label={`Ver perfil de ${name}`}
        >
          Ver perfil
        </Button>
      </Footer>
    </Card>
  );
}
