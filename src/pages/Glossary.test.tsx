import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Glossary from './Glossary';

function renderGlossary() {
  return render(
    <MemoryRouter>
      <Glossary />
    </MemoryRouter>,
  );
}

describe('Glossary', () => {
  it('renders the page title and the category sections', () => {
    renderGlossary();
    expect(screen.getByRole('heading', { level: 1, name: /glossary/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /describing data/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /reading charts/i })).toBeInTheDocument();
  });

  it('defines terms with their plain-language explanations', () => {
    renderGlossary();
    expect(screen.getByText('Median')).toBeInTheDocument();
    expect(screen.getByText(/half the values sit above it/i)).toBeInTheDocument();
  });

  it('links a term to the available exhibit where it appears', () => {
    renderGlossary();
    // "Truncated axis" appears in D1, which is available, so it links to the module.
    const card = screen.getByText('Truncated axis').closest('div')!;
    const link = within(card).getByRole('link', { name: /d1 · misleading graphs/i });
    expect(link).toHaveAttribute('href', '/modules/misleading-graphs');
  });

  it('does not link terms whose only module is still planned', () => {
    renderGlossary();
    // "Control group" only references C3 (planned), so it shows no exhibit links.
    const card = screen.getByText('Control group').closest('div')!;
    expect(within(card).queryByText(/appears in/i)).not.toBeInTheDocument();
  });
});
