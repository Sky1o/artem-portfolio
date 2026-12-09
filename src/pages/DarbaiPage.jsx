import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import ProjectsGrid from '../components/ProjectsGrid';
import { projectCategories, projects } from '../data/projects';
import { statItems } from '../data/siteContent';
import '../styles/darbai.css';

const filters = [{ id: 'all', label: 'Visi' }, ...projectCategories];

function DarbaiPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleProjects = activeFilter === 'all'
    ? projects
    : projects.filter(({ category }) => category === activeFilter);

  return (
    <div className="darbai-page">
      <Header />

      <main className="darbai-main">
        <div className="container-xxl">
          <section className="darbai-hero">
            <div className="darbai-hero-left">
              <h1>Mano <span>darbai</span></h1>
              <div className="darbai-filters" role="group" aria-label="Projektų kategorijos">
                {filters.map(({ id, label }) => (
                  <button
                    key={id}
                    className={`filter-btn ${activeFilter === id ? 'is-active' : ''}`}
                    type="button"
                    aria-pressed={activeFilter === id}
                    onClick={() => setActiveFilter(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="darbai-count" aria-live="polite">Projektai ({visibleProjects.length})</div>
          </section>

          <ProjectsGrid projects={visibleProjects} />

          <section className="darbai-footer">
            <Link to="/apie" className="more-btn">Daugiau apie mane</Link>
            <div className="stats">
              {statItems.map(({ value, label }) => (
                <div className="stat" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="portfolio-footer">© 2026 Artem Lobkov</footer>
    </div>
  );
}

export default DarbaiPage;
