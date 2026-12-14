'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/Container';
import { SearchFilters } from '@/components/SearchFilters';
import { ProfessionalCard } from '@/components/ProfessionalCard';
import type { Professional, ProfessionalFilters } from '@/lib/types';
import { Header, Title, Lead, Status, Grid, Empty, ErrorBox } from '@/views/SearchView/styles';

interface SearchViewProps {
  initialFilters: Required<ProfessionalFilters>;
  initialResults: Professional[];
  specialties: string[];
}

export function SearchView({ initialFilters, initialResults, specialties }: SearchViewProps) {
  const pathname = usePathname();

  const [filters, setFilters] = useState<Required<ProfessionalFilters>>(initialFilters);
  const [results, setResults] = useState<Professional[]>(initialResults);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const firstRun = useRef(true);

  useEffect(function syncUrlAndFetchResults() {
    const qs = new URLSearchParams();
    if (filters.query) qs.set('q', filters.query);
    if (filters.specialty) qs.set('especialidade', filters.specialty);
    if (filters.modality) qs.set('modalidade', filters.modality);
    const query = qs.toString();

    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    window.history.replaceState(null, '', query ? `${pathname}?${query}` : pathname);

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`/api/profissionais?${query}`, { signal: controller.signal });
        if (!res.ok) throw new Error(String(res.status));
        const json: { data: Professional[] } = await res.json();
        setResults(json.data);
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setError(true);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [filters, pathname]);

  const statusText = loading
    ? 'Buscando profissionais…'
    : error
      ? ''
      : `${results.length} ${results.length === 1 ? 'profissional encontrade' : 'profissionais encontrades'}`;

  return (
    <>
      <Header aria-labelledby="busca-titulo">
        <Container>
          <Title id="busca-titulo">Buscar atendimento</Title>
          <Lead>Encontre pessoas profissionais de saúde comprometidas com o cuidado inclusivo.</Lead>
          <SearchFilters
            value={filters}
            specialties={specialties}
            onChange={setFilters}
            onClear={() => setFilters({ query: '', specialty: '', modality: '' })}
          />
        </Container>
      </Header>

      <Container>
        <Status role="status" aria-live="polite" aria-busy={loading}>
          {statusText}
        </Status>

        {error && (
          <ErrorBox role="alert">
            Não foi possível carregar os resultados. Tente novamente em instantes.
          </ErrorBox>
        )}

        {!error && results.length === 0 && !loading && (
          <Empty>
            Nenhum resultado para esses filtros. Tente outra especialidade ou remova algum filtro.
          </Empty>
        )}

        <h2 className="sr-only">Resultados da busca</h2>
        {!error && results.length > 0 && (
          <Grid role="list" aria-label="Resultados da busca">
            {results.map((p) => (
              <li key={p.id}>
                <ProfessionalCard professional={p} />
              </li>
            ))}
          </Grid>
        )}
      </Container>
    </>
  );
}
