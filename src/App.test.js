import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { projectPath, projects } from './data/projects';

test('links every project card to its own page', () => {
  render(
    <MemoryRouter initialEntries={['/darbai']}>
      <App />
    </MemoryRouter>
  );

  const projectLinks = within(screen.getByRole('main')).getAllByRole('link');
  for (const project of projects) {
    const link = projectLinks.find((item) => item.textContent.startsWith(project.title));
    expect(link).toHaveAttribute('href', projectPath(project.slug));
  }
});

test.each(projects.map(({ slug, title }) => [slug, title]))('opens project %s directly', (slug, title) => {
  render(
    <MemoryRouter initialEntries={[projectPath(slug)]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: title, level: 1 })).toBeInTheDocument();
});
