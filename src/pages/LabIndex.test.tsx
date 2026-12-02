import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LabIndex from './LabIndex';

function renderLab(environment: 'detective' | 'statplay' | 'causation') {
  return render(
    <MemoryRouter>
      <LabIndex environment={environment} />
    </MemoryRouter>,
  );
}

describe('LabIndex', () => {
  it('shows the lab title and its exhibits', () => {
    renderLab('detective');
    expect(screen.getByRole('heading', { level: 1, name: /data detective/i })).toBeInTheDocument();
    expect(screen.getByText('The Average Trap')).toBeInTheDocument();
    expect(screen.getByText('Misleading Graphs')).toBeInTheDocument();
  });

  it('marks planned exhibits as in development', () => {
    renderLab('detective');
    expect(screen.getAllByText(/in development/i).length).toBeGreaterThan(0);
  });

  it('only lists exhibits for the requested environment', () => {
    renderLab('causation');
    expect(screen.getByText('The Hidden Variable')).toBeInTheDocument();
    expect(screen.queryByText('The Average Trap')).not.toBeInTheDocument();
  });
});
