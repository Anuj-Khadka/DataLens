import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import MisleadingGraphs from './MisleadingGraphs';
import { misleadingGraphs } from '../../content/modules/misleading-graphs';

function renderMG(onProgress = vi.fn()) {
  render(<MisleadingGraphs module={misleadingGraphs} resetSignal={0} onProgress={onProgress} />);
  return onProgress;
}

describe('MisleadingGraphs interaction', () => {
  it('starts on the truncated-axis case in the "As shown" view', () => {
    renderMG();
    expect(screen.getByRole('tab', { name: /truncated axis/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('button', { name: /as shown/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    // Misleading caption for the truncated case.
    expect(screen.getByText(/towers over the rival/i)).toBeInTheDocument();
  });

  it('flips to the honest view and reports observing', () => {
    const onProgress = renderMG();
    fireEvent.click(screen.getByRole('button', { name: /through the lens/i }));
    expect(screen.getByText(/nearly tied/i)).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(4);
  });

  it('switches cases, resets to "As shown", and reports experimenting', () => {
    const onProgress = renderMG();
    // Flip to honest first, then switch case — the new case should reset the view.
    fireEvent.click(screen.getByRole('button', { name: /through the lens/i }));
    fireEvent.click(screen.getByRole('tab', { name: /dual axis/i }));
    expect(screen.getByRole('tab', { name: /dual axis/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('button', { name: /as shown/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText(/track ice-cream sales/i)).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(3);
  });

  it('shows the honest dual-axis caption once flipped', () => {
    renderMG();
    fireEvent.click(screen.getByRole('tab', { name: /dual axis/i }));
    fireEvent.click(screen.getByRole('button', { name: /through the lens/i }));
    expect(screen.getByText(/barely move/i)).toBeInTheDocument();
  });

  it('describes the trick for the stretched-scale case', () => {
    renderMG();
    fireEvent.click(screen.getByRole('tab', { name: /stretched scale/i }));
    expect(screen.getByText(/zoomed y-axis/i)).toBeInTheDocument();
  });
});
