import { Link } from 'react-router-dom';
import { projectPath } from '../data/projects';

function ProjectsGrid({ projects }) {
  return (
    <div className="darbai-grid row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
      {projects.map(({ slug, title, subtitle, cover }) => (
        <div className="col" key={slug}>
          <Link className="grid-card" to={projectPath(slug)}>
            <img src={cover.src} alt="" style={{ objectPosition: cover.position }} loading="lazy" />
            <span className="card-label">
              <strong>{title}</strong>
              <span>{subtitle}</span>
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ProjectsGrid;
