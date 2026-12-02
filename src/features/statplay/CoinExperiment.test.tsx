import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import CoinExperiment from './CoinExperiment';
import { coinExperiment } from '../../content/modules/coin-experiment';

function renderCoin(onProgress = vi.fn()) {
  const utils = render(
    <CoinExperiment module={coinExperiment} resetSignal={0} onProgress={onProgress} />,
  );
  return { ...utils, onProgress };
}

describe('CoinExperiment interaction', () => {
  it('starts with no runs and an un-run histogram', () => {
    renderCoin();
    expect(screen.getByText(/no runs yet/i)).toBeInTheDocument();
    expect(screen.getByText(/amber bars/i)).toBeInTheDocument();
  });

  it('records a run and reports experiment progress on Flip 10', () => {
    const { onProgress } = renderCoin();
    fireEvent.click(screen.getByRole('button', { name: /^flip 10$/i }));
    expect(screen.queryByText(/no runs yet/i)).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /latest run: \d+ heads/i })).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(3);
  });

  it('is seeded: the same starting seed replays the same first run', () => {
    const first = render(
      <CoinExperiment module={coinExperiment} resetSignal={0} onProgress={vi.fn()} />,
    );
    fireEvent.click(first.getByRole('button', { name: /^flip 10$/i }));
    const labelA = first.getByRole('img', { name: /latest run/i }).getAttribute('aria-label');
    first.unmount();

    const second = render(
      <CoinExperiment module={coinExperiment} resetSignal={0} onProgress={vi.fn()} />,
    );
    fireEvent.click(second.getByRole('button', { name: /^flip 10$/i }));
    const labelB = second.getByRole('img', { name: /latest run/i }).getAttribute('aria-label');

    expect(labelA).toEqual(labelB);
  });

  it('runs 500 experiments and reports the 8+ heads share', () => {
    const { onProgress } = renderCoin();
    fireEvent.click(screen.getByRole('button', { name: /run 500 experiments/i }));
    expect(screen.getByText(/of 500 fair-coin experiments/i)).toBeInTheDocument();
    expect(screen.getByText(/8 or more heads/i)).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(4);
  });
});
