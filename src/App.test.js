import { render, screen } from '@testing-library/react';
import App from './App';

test('renders application header logo text', () => {
  render(<App />);
  const logoElement = screen.getByText(/Kenmerk/i);
  expect(logoElement).toBeInTheDocument();
});
