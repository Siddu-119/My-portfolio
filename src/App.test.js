import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio hero heading and key links', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', {
    level: 1,
    name: /Siddu B R/i,
  });
  expect(headingElement).toBeInTheDocument();

  const resumeLinks = screen.getAllByRole('link', { name: /View Resume/i });
  expect(resumeLinks[0]).toHaveAttribute('href', '/Resume.pdf');

  const githubLinks = screen.getAllByRole('link', { name: /GitHub Profile/i });
  expect(githubLinks[0]).toHaveAttribute('href', 'https://github.com/Siddu-119');
});
