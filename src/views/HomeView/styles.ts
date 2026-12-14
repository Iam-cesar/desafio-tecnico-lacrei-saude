import styled from 'styled-components';

export const Hero = styled.section`
  background: ${({ theme }) => theme.color.gradient.subtle};
  padding: ${({ theme }) => `${theme.spacing.xl} 0 ${theme.spacing.layoutL}`};

  ${({ theme }) => theme.media.desktop} {
    padding: ${({ theme }) => `${theme.spacing.layoutL} 0 ${theme.spacing.layoutXl}`};
  }
`;

export const HeroGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: center;

  ${({ theme }) => theme.media.desktop} {
    grid-template-columns: 1.1fr 0.9fr;
  }
`;

export const Eyebrow = styled.p`
  display: inline-block;
  margin-bottom: ${({ theme }) => theme.spacing.s};
  padding: ${({ theme }) => `${theme.spacing['3xs']} ${theme.spacing.xs}`};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.background.default};
  color: ${({ theme }) => theme.color.text.pressed};
  font-size: ${({ theme }) => theme.typography.text.smHigh.size};
  font-weight: 700;
`;

export const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.headline.base.size};
  line-height: ${({ theme }) => theme.typography.headline.base.lineHeight};
  font-weight: 700;

  ${({ theme }) => theme.media.tablet} {
    font-size: ${({ theme }) => theme.typography.headline.lg.size};
  }
  ${({ theme }) => theme.media.desktop} {
    font-size: ${({ theme }) => theme.typography.headline.xl.size};
  }

  em {
    font-style: normal;
    color: ${({ theme }) => theme.color.text.accent};
  }
`;

export const Lead = styled.p`
  margin-top: ${({ theme }) => theme.spacing.s};
  font-size: ${({ theme }) => theme.typography.text.xl.size};
  max-width: 56ch;
`;

export const Ctas = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.s};
  margin-top: ${({ theme }) => theme.spacing.l};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: row;
  }
`;

export const Illustration = styled.div`
  justify-self: center;
  width: 100%;
  max-width: 480px;

  img {
    width: 100%;
    height: auto;
  }
`;

export const Section = styled.section`
  padding: ${({ theme }) => `${theme.spacing.layoutL} 0 0`};
`;

export const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.headline.sm.size};
  font-weight: 700;
  line-height: ${({ theme }) => theme.typography.headline.sm.lineHeight};

  ${({ theme }) => theme.media.desktop} {
    font-size: ${({ theme }) => theme.typography.headline.base.size};
  }
`;

export const SectionLead = styled.p`
  margin-top: ${({ theme }) => theme.spacing['2xs']};
  max-width: 64ch;
`;

export const Cards = styled.ul`
  display: grid;
  gap: ${({ theme }) => theme.spacing.m};
  margin-top: ${({ theme }) => theme.spacing.l};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const ValueCard = styled.li`
  padding: ${({ theme }) => theme.spacing.m};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.background.accentSubtle};

  svg {
    width: 32px;
    height: 32px;
    color: ${({ theme }) => theme.color.text.accent};
    margin-bottom: ${({ theme }) => theme.spacing.s};
  }

  h3 {
    font-size: ${({ theme }) => theme.typography.text.xlHigh.size};
    margin-bottom: ${({ theme }) => theme.spacing['2xs']};
  }
`;

export const Steps = styled.ol`
  display: grid;
  gap: ${({ theme }) => theme.spacing.m};
  margin-top: ${({ theme }) => theme.spacing.l};
  padding: 0;
  list-style: none;
  counter-reset: passo;

  ${({ theme }) => theme.media.desktop} {
    grid-template-columns: repeat(3, 1fr);
  }

  li {
    counter-increment: passo;
    position: relative;
    padding: ${({ theme }) => `${theme.spacing.m} ${theme.spacing.m} ${theme.spacing.m} 72px`};
    border: 1px solid ${({ theme }) => theme.color.border.divider};
    border-radius: ${({ theme }) => theme.radius.md};
  }

  li::before {
    content: counter(passo);
    position: absolute;
    left: ${({ theme }) => theme.spacing.m};
    top: ${({ theme }) => theme.spacing.m};
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    border-radius: ${({ theme }) => theme.radius.circle};
    background: ${({ theme }) => theme.color.background.accent};
    color: ${({ theme }) => theme.color.text.invert};
    font-weight: 800;
  }

  strong {
    display: block;
    color: ${({ theme }) => theme.color.text.heading};
  }
`;

export const Banner = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.m};
  margin-top: ${({ theme }) => theme.spacing.layoutL};
  padding: ${({ theme }) => theme.spacing.l};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.primitives.emerald[80]};
  color: ${({ theme }) => theme.color.text.invert};

  h2 {
    color: ${({ theme }) => theme.color.text.invert};
  }

  ${({ theme }) => theme.media.desktop} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;
