import { Link } from 'react-router-dom';
import { projectPath, projects } from '../data/projects';

const columns = [0, 1].map((column) => projects.filter((_, index) => index % 2 === column));

function WorkStrip() {
  return (
    <div className="work-strip">
      {columns.map((column, index) => (
        <div className="strip-column" key={index}>
          {column.map(({ slug, title, cover }) => (
            <Link className="work-card" key={slug} to={projectPath(slug)} aria-label={title}>
              <img src={cover.src} alt="" style={{ objectPosition: cover.position }} loading="lazy" />
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

export default WorkStrip;
