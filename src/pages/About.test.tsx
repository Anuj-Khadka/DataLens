import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from './About';

function renderAbout() {
  return render(
    <MemoryRouter>
      <About />
    </MemoryRouter>,
  );
}

describe('About', () => {
  it('renders the page title and the mission', () => {
    renderAbout();
    expect(screen.getByRole('heading', { level: 1, name: /about datalens/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /what datalens is for/i })).toBeInTheDocument();
  });

  it('states the data and privacy policy', () => {
    renderAbout();
    expect(screen.getByText(/synthetic \(made-up\) data/i)).toBeInTheDocument();
    expect(screen.getByText(/no trackers, no analytics/i)).toBeInTheDocument();
  });

  it('lists all six steps of the learning arc', () => {
    renderAbout();
    for (const step of ['Investigate', 'Predict', 'Experiment', 'Observe', 'Understand', 'Apply']) {
      expect(screen.getByText(new RegExp(`${step}\\.`))).toBeInTheDocument();
    }
  });

  it('links to the source repository', () => {
    renderAbout();
    const repo = screen.getByRole('link', { name: /github\.com\/anuj-khadka\/datalens/i });
    expect(repo).toHaveAttribute('href', 'https://github.com/Anuj-Khadka/DataLens');
  });
});
