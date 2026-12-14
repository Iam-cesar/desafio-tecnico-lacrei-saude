import React, { useState } from 'react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme, screen } from '@/test-utils';
import { SearchFilters } from '@/components/SearchFilters';
import type { ProfessionalFilters } from '@/lib/types';

const EMPTY: Required<ProfessionalFilters> = { query: '', specialty: '', modality: '' };

function Harness({ onChangeSpy }: { onChangeSpy?: jest.Mock }) {
  const [value, setValue] = useState(EMPTY);
  return (
    <SearchFilters
      value={value}
      specialties={['Psicologia', 'Nutrição']}
      onChange={(v) => {
        onChangeSpy?.(v);
        setValue(v);
      }}
      onClear={() => setValue(EMPTY)}
    />
  );
}

describe('SearchFilters', () => {
  it('é um landmark de busca com campos rotulados', () => {
    renderWithTheme(<Harness />);
    expect(screen.getByRole('search', { name: 'Filtrar pessoas profissionais' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nome, especialidade ou cidade')).toHaveAttribute('maxLength', '100');
    expect(screen.getByLabelText('Especialidade')).toBeInTheDocument();
    expect(screen.getByLabelText('Modalidade')).toBeInTheDocument();
  });

  it('propaga alterações de texto e selects', async () => {
    const spy = jest.fn();
    renderWithTheme(<Harness onChangeSpy={spy} />);

    await userEvent.type(screen.getByLabelText('Nome, especialidade ou cidade'), 'Re');
    expect(spy).toHaveBeenLastCalledWith({ ...EMPTY, query: 'Re' });

    await userEvent.selectOptions(screen.getByLabelText('Especialidade'), 'Psicologia');
    await userEvent.selectOptions(screen.getByLabelText('Modalidade'), 'online');
    expect(spy).toHaveBeenLastCalledWith({ query: 'Re', specialty: 'Psicologia', modality: 'online' });
  });

  it('"Limpar filtros" fica desabilitado sem filtros e limpa tudo quando ativo', async () => {
    renderWithTheme(<Harness />);
    const clear = screen.getByRole('button', { name: 'Limpar filtros' });
    expect(clear).toBeDisabled();

    const input = screen.getByLabelText('Nome, especialidade ou cidade');
    await userEvent.type(input, 'psico');
    expect(clear).toBeEnabled();

    await userEvent.click(clear);
    expect(input).toHaveValue('');
    expect(clear).toBeDisabled();
  });
});
