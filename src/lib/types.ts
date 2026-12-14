export type Modality = 'presencial' | 'online';

export interface Professional {
  id: string;
  name: string;
  pronouns: string;
  specialty: string;
  council: string;
  city: string;
  state: string;
  modality: Modality[];
  price: string;
  acceptsHealthPlan: boolean;
  about: string;
  languages: string[];
}

export interface ProfessionalFilters {
  query?: string;
  specialty?: string;
  modality?: Modality | '';
}
