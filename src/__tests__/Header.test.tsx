import userEvent from '@testing-library/user-event';
import { act, renderWithTheme, screen, within } from '@/test-utils';
import { Header, NAV_LINKS } from '@/components/Header';

jest.mock('next/navigation', () => ({
  usePathname: () => '/busca',
}));

describe('Header', () => {
  const openMenu = () => userEvent.click(screen.getByRole('button', { name: 'Abrir menu' }));

  it('é um landmark banner com navegação principal e todos os links', async () => {
    renderWithTheme(<Header />);
    await openMenu();
    expect(screen.getByRole('banner')).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    NAV_LINKS.forEach(({ label }) => {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
    });
  });

  it('marca a página atual com aria-current', async () => {
    renderWithTheme(<Header />);
    await openMenu();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    expect(within(nav).getByRole('link', { name: 'Buscar atendimento' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('link', { name: 'Início' })).not.toHaveAttribute('aria-current');
  });

  it('logo leva à página inicial com nome acessível', () => {
    renderWithTheme(<Header />);
    expect(screen.getByRole('link', { name: /página inicial/i })).toHaveAttribute('href', '/');
  });

  it('abre e fecha o menu mobile, atualizando aria-expanded; Esc fecha', async () => {
    renderWithTheme(<Header />);
    const toggle = screen.getByRole('button', { name: 'Abrir menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('expõe o nav com id menu e abre ao receber hashchange #menu', async () => {
    renderWithTheme(<Header />);
    const toggle = screen.getByRole('button', { name: 'Abrir menu' });
    expect(toggle).toHaveAttribute('aria-controls', 'menu');
    expect(document.getElementById('menu')).toHaveAttribute('aria-label', 'Navegação principal');

    act(() => {
      window.location.hash = '#menu';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByRole('button', { name: 'Fechar menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });
});
