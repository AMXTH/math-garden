import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';

test('renders tab bar on home', () => {
  render(<MemoryRouter initialEntries={['/']}><AppRoutes /></MemoryRouter>);
  for (const label of ['Today', 'Map', 'Growth', 'More']) {
    expect(screen.getByRole('link', { name: new RegExp(label) })).toBeInTheDocument();
  }
});
