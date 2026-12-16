import { renderWithTheme, screen } from '@/test-utils';
import { SkipLink } from '@/components/SkipLink';

describe('SkipLink', () => {
  it('renderiza os três atalhos com href e accessKey', () => {
    renderWithTheme(<SkipLink />);
    const links = screen.getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['#conteudo', '#menu', '#rodape']);
    expect(links.map((l) => l.getAttribute('accesskey'))).toEqual(['1', '2', '3']);
  });
});
