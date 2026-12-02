import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import AverageTrap from './AverageTrap';
import { averageTrap } from '../../content/modules/average-trap';

function renderTrap(onProgress = vi.fn()) {
  render(<AverageTrap module={averageTrap} resetSignal={0} onProgress={onProgress} />);
  return onProgress;
}

describe('AverageTrap interaction', () => {
  it('starts with the $100,000 mean and $53,500 median', () => {
    renderTrap();
    // Each value appears in both a marker label and an observe readout.
    expect(screen.getAllByText('$100,000').length).toBeGreaterThan(0);
    expect(screen.getAllByText('$53,500').length).toBeGreaterThan(0);
    expect(screen.getByText('1 of 10')).toBeInTheDocument();
  });

  it('lowering the top earner pulls the mean down but leaves the median put', () => {
    renderTrap();
    const topInput = screen.getByLabelText(/top salary in thousands/i);
    fireEvent.change(topInput, { target: { value: '70' } });

    // all = [42,45,48,50,52,55,58,60,65,70] -> mean 54.5, median 53.5
    expect(screen.getAllByText('$54,500').length).toBeGreaterThan(0);
    expect(screen.getAllByText('$53,500').length).toBeGreaterThan(0);
    expect(screen.getByText('5 of 10')).toBeInTheDocument();
    expect(screen.queryByText('$100,000')).not.toBeInTheDocument();
    expect(screen.getByText(/describes the group well/i)).toBeInTheDocument();
  });

  it('reports progress when the user experiments', () => {
    const onProgress = renderTrap();
    fireEvent.change(screen.getByLabelText(/top salary in thousands/i), {
      target: { value: '300' },
    });
    expect(onProgress).toHaveBeenCalledWith(4);
  });
});
