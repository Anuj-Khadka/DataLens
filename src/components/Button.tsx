import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'dark' | 'secondary';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-detective text-ink', // amber fill, ink text
  dark: 'bg-ink text-paper',
  secondary: 'bg-card text-ink',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/**
 * A square, bordered action button in the museum-signage style. Always a real
 * <button>; minimum height meets the 44px touch-target rule.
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
      className={`min-h-[44px] cursor-pointer border-2 border-ink px-4 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
