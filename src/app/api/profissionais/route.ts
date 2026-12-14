import { NextResponse, type NextRequest } from 'next/server';
import { listProfessionals } from '@/lib/professionals';
import type { Modality } from '@/lib/types';

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const modality = searchParams.get('modalidade');

  const results = listProfessionals({
    query: searchParams.get('q') ?? '',
    specialty: searchParams.get('especialidade') ?? '',
    modality: modality === 'online' || modality === 'presencial' ? (modality as Modality) : '',
  });

  return NextResponse.json({ total: results.length, data: results });
}
