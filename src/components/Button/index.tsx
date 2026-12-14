'use client';

import React from 'react';
import {StyledButton, StyledLink} from "@/components/Button/styles";

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'md' | 'sm';

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
  children: React.ReactNode;
};

type AsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { href?: undefined };
type AsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href'> & { href: string };

export type ButtonProps = AsButton | AsLink;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'start',
    fullWidth = false,
    children,
    ...rest
  } = props;

  const content = (
    <>
      {icon && iconPosition === 'start' && <span aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'end' && <span aria-hidden="true">{icon}</span>}
    </>
  );

  const styleProps = { $variant: variant, $size: size, $fullWidth: fullWidth };

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest as AsLink;
    return (
      <StyledLink href={href} {...styleProps} {...linkRest}>
        {content}
      </StyledLink>
    );
  }

  const { type = 'button', ...buttonRest } = rest as AsButton;
  return (
    <StyledButton type={type} {...styleProps} {...buttonRest}>
      {content}
    </StyledButton>
  );
}
