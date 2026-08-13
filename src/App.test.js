import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
    const linkElement = screen.getByText('ASVAA Global Technologies');
    expect(linkElement).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Engineering Intelligent Industry' })).toBeInTheDocument();
});
