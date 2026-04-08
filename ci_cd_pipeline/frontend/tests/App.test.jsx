import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('App', () => {
  it('renders headline and deployment messages', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /react ci\/cd frontend/i })).toBeInTheDocument();
    expect(screen.getByText(/automated tests run on pull requests/i)).toBeInTheDocument();
    expect(screen.getByTestId('build-date')).toBeInTheDocument();
  });
});