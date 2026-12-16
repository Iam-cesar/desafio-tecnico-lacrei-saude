'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { ArrowRightIcon, HeartIcon, SearchIcon, ShieldIcon, UsersIcon } from '@/components/icons';
import { Hero, HeroGrid, Eyebrow, Title, Lead, Ctas, Illustration, Section, SectionTitle, SectionLead, Cards, ValueCard, Steps, Banner } from '@/views/HomeView/styles';

const VALUES = [
  {
    Icon: ShieldIcon,
    title: 'Segurança',
    text: 'Profissionais verificades, com registro em conselho e compromisso com o cuidado inclusivo.',
  },
  {
    Icon: HeartIcon,
    title: 'Acolhimento',
    text: 'Respeito ao nome, aos pronomes e à história de cada pessoa, sem julgamentos.',
  },
  {
    Icon: UsersIcon,
    title: 'Representatividade',
    text: 'Uma rede construída com e para a comunidade LGBTQIAPN+.',
  },
];

export function HomeView() {
  return (
    <>
      <Hero aria-labelledby="hero-titulo">
        <Container>
          <HeroGrid>
            <div>
              <Eyebrow>Saúde inclusiva para a comunidade LGBTQIAPN+</Eyebrow>
              <Title id="hero-titulo">
                Cuidado que <em>acolhe</em>, respeita e protege você.
              </Title>
              <Lead>
                A Lacrei Saúde conecta pessoas LGBTQIAPN+ a profissionais de saúde que oferecem
                atendimento seguro, inclusivo e de qualidade.
              </Lead>
              <Ctas>
                <Button href="/busca" icon={<SearchIcon />}>
                  Buscar atendimento
                </Button>
                <Button
                  href="/#como-funciona"
                  variant="secondary"
                  icon={<ArrowRightIcon />}
                  iconPosition="end"
                >
                  Como funciona
                </Button>
              </Ctas>
            </div>
            <Illustration>
              <Image
                src="/ilustracao-acolhimento.svg"
                alt="Ilustração de duas pessoas lado a lado com um coração acima, simbolizando acolhimento"
                width={480}
                height={400}
                priority
              />
            </Illustration>
          </HeroGrid>
        </Container>
      </Hero>

      <Section aria-labelledby="missao-titulo">
        <Container>
          <SectionTitle id="missao-titulo">Nossa missão</SectionTitle>
          <SectionLead>
            Garantir que cada pessoa se sinta segura ao buscar cuidado. Tecnologia também é uma
            forma de cuidado — e cada detalhe desta experiência foi pensado para incluir.
          </SectionLead>
          <Cards>
            {VALUES.map(({ Icon, title, text }) => (
              <ValueCard key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </ValueCard>
            ))}
          </Cards>
        </Container>
      </Section>

      <Section id="como-funciona" aria-labelledby="como-titulo">
        <Container>
          <SectionTitle id="como-titulo">Como funciona</SectionTitle>
          <Steps>
            <li>
              <strong>Busque</strong>
              Filtre por especialidade, cidade ou atendimento online.
            </li>
            <li>
              <strong>Conheça</strong>
              Veja pronomes, formação e a forma de atendimento de cada profissional.
            </li>
            <li>
              <strong>Agende</strong>
              Entre em contato e receba um cuidado que respeita quem você é.
            </li>
          </Steps>

          <Banner>
            <div>
              <SectionTitle as="h2">Pronta, pronto ou prontu para começar?</SectionTitle>
              <p>Encontre agora uma pessoa profissional de saúde que acolhe você.</p>
            </div>
            <Button href="/busca" variant="secondary" icon={<ArrowRightIcon />} iconPosition="end">
              Ver profissionais
            </Button>
          </Banner>
        </Container>
      </Section>
    </>
  );
}
