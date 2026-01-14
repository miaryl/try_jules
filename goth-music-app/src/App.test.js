import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Goth Music App heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Goth Music App/i);
  expect(headingElement).toBeInTheDocument();
});
