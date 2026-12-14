import type { Metadata } from 'next';
import { SearchView } from '@/views/SearchView';
import { getSpecialties, listProfessionals } from '@/lib/professionals';
import { MAX_QUERY_LENGTH, type Modality } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Buscar atendimento',
  description:
    'Encontre pessoas profissionais de saúde inclusivas por especialidade, cidade ou modalidade.',
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const m = first(sp.modalidade);
  const initialFilters = {
    query: first(sp.q).slice(0, MAX_QUERY_LENGTH),
    specialty: first(sp.especialidade),
    modality: (m === 'online' || m === 'presencial' ? m : '') as Modality | '',
  };

  return (
    <SearchView
      initialFilters={initialFilters}
      initialResults={listProfessionals(initialFilters)}
      specialties={getSpecialties()}
    />
  );
}
