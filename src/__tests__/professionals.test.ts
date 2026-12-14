import { filterProfessionals, listProfessionals, normalize } from '@/lib/professionals';
import { MAX_QUERY_LENGTH } from '@/lib/types';

describe('lib/professionals (mock de API)', () => {
  const all = listProfessionals();

  it('normaliza acentos e caixa', () => {
    expect(normalize('  São PAULO ')).toBe('sao paulo');
  });

  it('busca por texto ignorando acentos', () => {
    const r = filterProfessionals(all, { query: 'sao paulo' });
    expect(r.map((p) => p.city)).toEqual(['São Paulo']);
  });

  it('combina especialidade e modalidade', () => {
    const r = filterProfessionals(all, { specialty: 'Psicologia', modality: 'online' });
    expect(r).toHaveLength(1);
    expect(r[0].specialty).toBe('Psicologia');
  });

  it('considera só os primeiros MAX_QUERY_LENGTH caracteres do termo', () => {
    const query = 'Psicologia'.padEnd(MAX_QUERY_LENGTH, ' ') + 'zzz'.repeat(1000);
    const r = filterProfessionals(all, { query });
    expect(r.map((p) => p.specialty)).toEqual(['Psicologia']);
  });

  it('sem filtros retorna a lista completa', () => {
    expect(filterProfessionals(all, {})).toHaveLength(all.length);
  });
});
