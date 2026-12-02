import { render, screen, within } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import App from './App';

describe('App shell', () => {
  it('renders the hero headline on the home route', () => {
    render(
      <HashRouter>
        <App />
      </HashRouter>,
    );
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent).toMatch(/see beyond/i);
    expect(h1.textContent).toMatch(/the numbers/i);
  });

  it('exposes the primary navigation with the three labs', () => {
    render(
      <HashRouter>
        <App />
      </HashRouter>,
    );
    const nav = screen.getByRole('navigation', { name: /primary/i });
    expect(within(nav).getByRole('link', { name: /data detective/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /causation lab/i })).toBeInTheDocument();
  });
});
