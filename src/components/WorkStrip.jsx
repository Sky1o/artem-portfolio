import { Link } from 'react-router-dom';
import { projectPath, projectsByLanguage } from '../data/projects';
import { useLanguage } from '../LanguageContext';

function WorkStrip() {
  const { language } = useLanguage();
  const projects = projectsByLanguage[language];
  const columns = [0, 1].map((column) => projects.filter((_, index) => index % 2 === column));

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
