import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProfessionalIds, getProfessionalById } from '@/lib/professionals';
import { ProfessionalView } from '@/views/ProfessionalView';

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getAllProfessionalIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = getProfessionalById(id);
  return p ? { title: `${p.name} – ${p.specialty}`, description: p.about } : { title: 'Página não encontrada' };
}

export default async function ProfessionalPage({ params }: Params) {
  const { id } = await params;
  const professional = getProfessionalById(id);
  if (!professional) notFound();
  return <ProfessionalView professional={professional} />;
}
