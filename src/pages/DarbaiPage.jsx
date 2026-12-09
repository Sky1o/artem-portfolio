import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import ProjectsGrid from '../components/ProjectsGrid';
import { projectCategories, projectsByLanguage } from '../data/projects';
import { statItems } from '../data/siteContent';
import { useLanguage } from '../LanguageContext';
import '../styles/darbai.css';

const filters = ['all', ...projectCategories];

function DarbaiPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { language, text } = useLanguage();
  const projects = projectsByLanguage[language];
  const { catalog } = text;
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
              <h1>{catalog.titleStart} <span>{catalog.titleEnd}</span></h1>
              <div className="darbai-filters" role="group" aria-label={catalog.categories}>
                {filters.map((id) => (
                  <button
                    key={id}
                    className={`filter-btn ${activeFilter === id ? 'is-active' : ''}`}
                    type="button"
                    aria-pressed={activeFilter === id}
                    onClick={() => setActiveFilter(id)}
                  >
                    {catalog.filters[id]}
                  </button>
                ))}
              </div>
            </div>
            <div className="darbai-count" aria-live="polite">{catalog.count} ({visibleProjects.length})</div>
          </section>

          <ProjectsGrid projects={visibleProjects} />

          <section className="darbai-footer">
            <Link to="/apie" className="more-btn">{text.moreAbout}</Link>
            <div className="stats">
              {statItems.map(({ value, id }) => (
                <div className="stat" key={id}>
                  <strong>{value}</strong>
                  <span>{text.stats[id]}</span>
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
