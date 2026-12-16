import { renderWithTheme } from '@/test-utils';
import { Logo } from '@/components/Logo';

describe('Logo', () => {
  it('gera ids de title únicos e referenciados por aria-labelledby', () => {
    const { container } = renderWithTheme(
      <>
        <Logo />
        <Logo />
      </>,
    );
    const svgs = container.querySelectorAll('svg');
    const ids = Array.from(container.querySelectorAll('title')).map((t) => t.id);
    expect(new Set(ids).size).toBe(2);
    svgs.forEach((svg, i) => expect(svg).toHaveAttribute('aria-labelledby', ids[i]));
  });
});
