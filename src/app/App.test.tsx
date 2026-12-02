import { render, screen } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import App from './App';

describe('App scaffold', () => {
  it('renders the hero headline on the home route', () => {
    render(
      <HashRouter>
        <App />
      </HashRouter>,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: /see beyond the numbers/i }),
    ).toBeInTheDocument();
  });

  it('exposes the primary navigation', () => {
    render(
      <HashRouter>
        <App />
      </HashRouter>,
    );
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  });
});
