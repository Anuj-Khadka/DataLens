import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'dark' | 'secondary';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-gradient-to-br from-detective to-detective-deep text-[#3a1c00] shadow-soft',
  dark: 'bg-ink text-paper shadow-soft',
  secondary: 'bg-card text-ink border border-line shadow-soft',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/**
 * A rounded pill action button. Always a real <button>; minimum height meets the
 * 44px touch-target rule.
 */
export default function Button({
  variant = 'secondary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`min-h-[44px] cursor-pointer rounded-full px-5 py-2.5 font-bold transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
