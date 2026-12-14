import userEvent from '@testing-library/user-event';
import { renderWithTheme, screen } from '@/test-utils';
import { Button } from '@/components/Button';

describe('Button', () => {
  it('renderiza um <button type="button"> e executa o onClick', async () => {
    const onClick = jest.fn();
    renderWithTheme(<Button onClick={onClick}>Buscar</Button>);

    const btn = screen.getByRole('button', { name: 'Buscar' });
    expect(btn).toHaveAttribute('type', 'button');

    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('é acionável pelo teclado (Enter e Espaço)', async () => {
    const onClick = jest.fn();
    renderWithTheme(<Button onClick={onClick}>Salvar</Button>);

    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Salvar' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('renderiza como link de navegação quando recebe href', () => {
    renderWithTheme(<Button href="/busca">Buscar atendimento</Button>);
    const link = screen.getByRole('link', { name: 'Buscar atendimento' });
    expect(link).toHaveAttribute('href', '/busca');
  });

  it('não dispara ação quando desabilitado', async () => {
    const onClick = jest.fn();
    renderWithTheme(
      <Button onClick={onClick} disabled>
        Enviar
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('esconde o ícone decorativo de leitores de tela', () => {
    renderWithTheme(<Button icon={<svg data-testid="icone" />}>Com ícone</Button>);
    expect(screen.getByTestId('icone').parentElement).toHaveAttribute('aria-hidden', 'true');
  });
});
