import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_STYLES =
  'inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold uppercase tracking-[0.07em] transition-all duration-150 ease-out select-none active:translate-y-0 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-theme-accent';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-theme-accent text-theme-accentContrast border border-theme-accentBright shadow-[2px_2px_0px_var(--pixel-shadow)] hover:bg-theme-accentBright hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_rgb(var(--theme-accent)/0.42)]',
  secondary:
    'bg-theme-btnSecondary text-theme-accentSecText border border-theme-accent/80 shadow-[2px_2px_0px_var(--pixel-shadow)] hover:bg-theme-accent hover:text-theme-accentContrast hover:border-theme-accentBright hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_rgb(var(--theme-accent)/0.38)]',
  outline:
    'bg-theme-btnOutline text-theme-textSecondary border border-theme-borderStrong shadow-[2px_2px_0px_var(--pixel-shadow)] hover:border-theme-accent/80 hover:text-theme-accent hover:bg-theme-surfaceTintHover hover:-translate-x-[1px] hover:-translate-y-[1px]',
  ghost:
    'bg-transparent text-theme-accent border border-transparent hover:text-theme-accentBright hover:bg-theme-accent/10',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[11px]',
  md: 'px-4 py-2 text-xs',
  lg: 'px-4 py-2.5 text-xs',
};

export function buttonClasses(
  variant: ButtonVariant = 'outline',
  size: ButtonSize = 'md',
  className = ''
) {
  return `${BASE_STYLES} ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`.trim();
}

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ActionButton({
  variant = 'outline',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  );
}

interface ActionLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
}

export function ActionLink({
  variant = 'outline',
  size = 'md',
  className = '',
  external = false,
  ...props
}: ActionLinkProps) {
  return (
    <a
      target={external ? '_blank' : props.target}
      rel={external ? 'noopener noreferrer' : props.rel}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  );
}
