import userEvent from '@testing-library/user-event';
import { renderWithTheme, screen } from '@/test-utils';
import { Footer, FOOTER_LINKS, SOCIAL_LINKS } from '@/components/Footer';

describe('Footer', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
    window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  });

  it('é um landmark contentinfo com os links institucionais', () => {
    renderWithTheme(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    FOOTER_LINKS.forEach(({ label }) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });
  });

  it('redes sociais externas têm texto acessível e não abrem nova janela', () => {
    renderWithTheme(<Footer />);
    SOCIAL_LINKS.filter((s) => s.href.startsWith('http')).forEach(({ label }) => {
      const link = screen.getByRole('link', { name: label });
      expect(link).not.toHaveAttribute('target');
      expect(label).toMatch(/site externo/);
    });
  });

  it('botão "voltar ao topo" rola a página para o início', async () => {
    renderWithTheme(<Footer />);
    await userEvent.click(screen.getByRole('button', { name: 'Voltar ao topo da página' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
