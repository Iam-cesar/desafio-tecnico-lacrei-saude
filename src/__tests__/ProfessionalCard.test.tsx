import { renderWithTheme, screen } from '@/test-utils';
import { ProfessionalCard } from '@/components/ProfessionalCard';
import { listProfessionals } from '@/lib/professionals';

describe('ProfessionalCard', () => {
  const professional = listProfessionals()[1];

  it('é um article identificado pelo nome da pessoa profissional', () => {
    renderWithTheme(<ProfessionalCard professional={professional} />);
    expect(screen.getByRole('article', { name: professional.name })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: professional.name })).toBeInTheDocument();
  });

  it('mostra pronomes, especialidade e modalidade', () => {
    renderWithTheme(<ProfessionalCard professional={professional} />);
    expect(screen.getByText(/elu\/delu/)).toBeInTheDocument();
    expect(screen.getByText('Online')).toBeInTheDocument();
    expect(screen.queryByText('Presencial')).not.toBeInTheDocument();
  });

  it('link "Ver perfil" tem nome acessível único e aponta para a página de detalhes', () => {
    renderWithTheme(<ProfessionalCard professional={professional} />);
    expect(screen.getByRole('link', { name: `Ver perfil de ${professional.name}` })).toHaveAttribute(
      'href',
      `/profissionais/${professional.id}`,
    );
  });
});
