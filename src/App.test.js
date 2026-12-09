import { fireEvent, render, screen, within } from '@testing-library/react';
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

test('switches project text and remembers English on the next visit', () => {
  const project = (
    <MemoryRouter initialEntries={['/darbai/samurajai']}>
      <App />
    </MemoryRouter>
  );
  const { unmount } = render(project);

  fireEvent.click(screen.getByRole('button', { name: 'Switch to English' }));
  expect(screen.getByRole('heading', { name: 'Samurai Scene', level: 1 })).toBeInTheDocument();
  expect(screen.getByText('Open the full node graph')).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute('lang', 'en');
  unmount();

  render(project);
  expect(screen.getByRole('heading', { name: 'Samurai Scene', level: 1 })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Perjungti į lietuvių kalbą' }));
  expect(screen.getByRole('heading', { name: 'Samurajų scena', level: 1 })).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute('lang', 'lt');
});
