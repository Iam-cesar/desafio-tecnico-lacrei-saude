'use client';

import React from 'react';
import { MAX_QUERY_LENGTH, type ProfessionalFilters } from '@/lib/types';
import { Button } from '@/components/Button';
import { CloseIcon } from '@/components/icons';
import { Form, Field, Label, Input, Select, ClearWrap } from '@/components/SearchFilters/styles';

interface SearchFiltersProps {
  value: Required<ProfessionalFilters>;
  specialties: string[];
  onChange: (value: Required<ProfessionalFilters>) => void;
  onClear: () => void;
}

export function SearchFilters({ value, specialties, onChange, onClear }: SearchFiltersProps) {
  const hasFilters = Boolean(value.query || value.specialty || value.modality);

  return (
    <Form
      role="search"
      aria-label="Filtrar pessoas profissionais"
      onSubmit={(e) => e.preventDefault()}
    >
      <Field>
        <Label htmlFor="busca-termo">Nome, especialidade ou cidade</Label>
        <Input
          id="busca-termo"
          type="search"
          inputMode="search"
          autoComplete="off"
          maxLength={MAX_QUERY_LENGTH}
          placeholder="Ex.: psicologia, Recife"
          value={value.query}
          onChange={(e) => onChange({ ...value, query: e.target.value })}
        />
      </Field>

      <Field>
        <Label htmlFor="busca-especialidade">Especialidade</Label>
        <Select
          id="busca-especialidade"
          value={value.specialty}
          onChange={(e) => onChange({ ...value, specialty: e.target.value })}
        >
          <option value="">Todas</option>
          {specialties.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </Field>

      <Field>
        <Label htmlFor="busca-modalidade">Modalidade</Label>
        <Select
          id="busca-modalidade"
          value={value.modality}
          onChange={(e) =>
            onChange({ ...value, modality: e.target.value as Required<ProfessionalFilters>['modality'] })
          }
        >
          <option value="">Todas</option>
          <option value="online">Online</option>
          <option value="presencial">Presencial</option>
        </Select>
      </Field>

      <ClearWrap>
        <Button
          type="button"
          variant="tertiary"
          onClick={onClear}
          disabled={!hasFilters}
          icon={<CloseIcon />}
        >
          Limpar filtros
        </Button>
      </ClearWrap>
    </Form>
  );
}
