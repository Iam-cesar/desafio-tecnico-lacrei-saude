import data from '@/data/professionals.json';
import { MAX_QUERY_LENGTH, type Professional, type ProfessionalFilters } from './types';

const professionals = data as Professional[];

export const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

export function getSpecialties(): string[] {
  return Array.from(new Set(professionals.map((p) => p.specialty))).sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );
}

export function filterProfessionals(
  list: Professional[],
  { query = '', specialty = '', modality = '' }: ProfessionalFilters,
): Professional[] {
  const q = normalize(query.slice(0, MAX_QUERY_LENGTH));
  return list.filter((p) => {
    const matchesQuery =
      !q ||
      [p.name, p.specialty, p.city, p.state].some((field) => normalize(field).includes(q));
    const matchesSpecialty = !specialty || p.specialty === specialty;
    const matchesModality = !modality || p.modality.includes(modality);
    return matchesQuery && matchesSpecialty && matchesModality;
  });
}

export function listProfessionals(filters: ProfessionalFilters = {}): Professional[] {
  return filterProfessionals(professionals, filters);
}

export function getProfessionalById(id: string): Professional | undefined {
  return professionals.find((p) => p.id === id);
}

export function getAllProfessionalIds(): string[] {
  return professionals.map((p) => p.id);
}
