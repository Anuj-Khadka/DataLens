import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import HiddenVariable from './HiddenVariable';
import { hiddenVariable } from '../../content/modules/hidden-variable';

function renderHV(onProgress = vi.fn()) {
  render(<HiddenVariable module={hiddenVariable} resetSignal={0} onProgress={onProgress} />);
  return onProgress;
}

describe('HiddenVariable interaction', () => {
  it('starts un-revealed with no intervention chosen', () => {
    renderHV();
    expect(screen.getByRole('button', { name: /reveal the hidden variable/i })).toBeInTheDocument();
    expect(screen.getByText(/moves together\?/i)).toBeInTheDocument();
    expect(screen.getByText(/pick an intervention/i)).toBeInTheDocument();
    expect(screen.getByText('98')).toBeInTheDocument(); // baseline drownings/year
  });

  it('reveals the common cause and reports progress', () => {
    const onProgress = renderHV();
    fireEvent.click(screen.getByRole('button', { name: /reveal the hidden variable/i }));
    expect(screen.getByText('HOT WEATHER')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /hide hidden variable/i })).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(3);
  });

  it('banning ice cream leaves drownings unchanged', () => {
    const onProgress = renderHV();
    expect(screen.getByText('767k')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ban ice cream/i }));
    expect(screen.queryByText('767k')).not.toBeInTheDocument(); // ice cream now 0
    expect(screen.getByText('98')).toBeInTheDocument(); // drownings unchanged
    expect(screen.getByText(/did not change at all/i)).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(4);
  });

  it('adding summer lifeguards cuts drownings on the real causal path', () => {
    renderHV();
    fireEvent.click(screen.getByRole('button', { name: /add summer lifeguards/i }));
    expect(screen.getByText('69')).toBeInTheDocument(); // reduced total
    expect(screen.getByText('−30%')).toBeInTheDocument();
    expect(screen.getByText(/lifeguards act on the real path/i)).toBeInTheDocument();
  });
});
