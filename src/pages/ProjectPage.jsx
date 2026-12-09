import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import { projects } from '../data/projects';
import '../styles/project.css';

function ProjectGallery({ title, images, portrait }) {
  const columns = images.length === 3 ? 3 : 2;
  const rows = Array.from({ length: Math.ceil(images.length / columns) }, (_, index) =>
    images.slice(index * columns, (index + 1) * columns)
  );
  const defaultRatio = portrait ? 3 / 4 : 16 / 9;

  return (
    <section className="project-gallery">
      <h2>{title}</h2>
      <div className={`project-gallery-grid${portrait ? ' project-gallery-grid--portrait' : ''}`}>
        {rows.map((row) => (
          <div
            className="project-gallery-row"
            key={row[0].src}
            style={{ '--gallery-columns': row.map(({ ratio = defaultRatio }) => `minmax(0, ${ratio}fr)`).join(' ') }}
          >
            {row.map(({ src, alt, ratio = defaultRatio }) => (
              <figure key={src}>
                <a
                  className="project-gallery-image"
                  style={{ '--image-ratio': ratio }}
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Atidaryti visą vaizdą – ${alt}`}
                >
                  <img src={src} alt={alt} loading="lazy" />
                </a>
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function GeometryNodes({ src, alt, description }) {
  return (
    <section className="project-gallery project-geometry">
      <h2>Geometry Nodes</h2>
      <p>{description}</p>
      <a className="project-geometry-link" href={src} target="_blank" rel="noreferrer">
        <img className="project-geometry-image" src={src} alt={alt} loading="lazy" />
        <span>Atidaryti visą mazgų schemą <span aria-hidden="true">↗</span></span>
      </a>
    </section>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  return (
    <div className="project-page">
      <Header />
      <main className="project-main">
        <Link to="/darbai" className="project-back">← Visi darbai</Link>

        {project ? (
          <>
            <div className="project-hero">
              <div className="project-copy">
                <h1>{project.title}</h1>
                <p className="project-subtitle">{project.subtitle}</p>
                <ul className="project-tags" aria-label="Įrankiai ir įgūdžiai">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>

              {project.video ? (
                <video
                  className="project-feature"
                  src={project.video.src}
                  poster={project.video.poster}
                  aria-label={project.video.label}
                  controls
                  playsInline
                  preload="none"
                >
                  <a href={project.video.src}>Atidaryti vaizdo įrašą</a>
                </video>
              ) : (
                <img
                  className={`project-feature${project.portrait ? ' project-feature-portrait' : ''}`}
                  src={project.cover.src}
                  alt={project.cover.alt}
                />
              )}
            </div>

            {project.geometryNodes && <GeometryNodes {...project.geometryNodes} />}
            {project.galleries.map((gallery) => <ProjectGallery key={gallery.title} {...gallery} portrait={project.portrait} />)}
          </>
        ) : (
          <h1>Projektas nerastas</h1>
        )}
      </main>
      <footer className="portfolio-footer">© 2026 Artem Lobkov</footer>
    </div>
  );
}

export default ProjectPage;
