import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeroExhibit from './HeroExhibit';

describe('HeroExhibit (As published / Through the lens toggle)', () => {
  it('starts on the truncated "As published" axis', () => {
    render(<HeroExhibit />);
    expect(screen.getByText(/check where the y-axis starts/i)).toBeInTheDocument();
    expect(screen.getByText('74.5%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /as published/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('switches to the full 0–100 axis and updates the caption', async () => {
    const user = userEvent.setup();
    render(<HeroExhibit />);

    await user.click(screen.getByRole('button', { name: /through the lens/i }));

    expect(screen.getByText(/axis starting at zero/i)).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /through the lens/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('can switch back to the published view', async () => {
    const user = userEvent.setup();
    render(<HeroExhibit />);
    await user.click(screen.getByRole('button', { name: /through the lens/i }));
    await user.click(screen.getByRole('button', { name: /as published/i }));
    expect(screen.getByText(/check where the y-axis starts/i)).toBeInTheDocument();
  });
});
