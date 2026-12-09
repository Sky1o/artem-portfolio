import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import { projectsByLanguage } from '../data/projects';
import { useLanguage } from '../LanguageContext';
import '../styles/project.css';

function ProjectGallery({ title, images, portrait, openImage }) {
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
                  aria-label={`${openImage} – ${alt}`}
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

function GeometryNodes({ src, alt, description, openGraph }) {
  return (
    <section className="project-gallery project-geometry">
      <h2>Geometry Nodes</h2>
      <p>{description}</p>
      <a className="project-geometry-link" href={src} target="_blank" rel="noreferrer">
        <img className="project-geometry-image" src={src} alt={alt} loading="lazy" />
        <span>{openGraph} <span aria-hidden="true">↗</span></span>
      </a>
    </section>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const { language, text } = useLanguage();
  const project = projectsByLanguage[language].find((item) => item.slug === slug);

  return (
    <div className="project-page">
      <Header />
      <main className="project-main">
        <Link to="/darbai" className="project-back">← {text.project.allWorks}</Link>

        {project ? (
          <>
            <div className="project-hero">
              <div className="project-copy">
                <h1>{project.title}</h1>
                <p className="project-subtitle">{project.subtitle}</p>
                <ul className="project-tags" aria-label={text.project.skills}>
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
                  <a href={project.video.src}>{text.project.openVideo}</a>
                </video>
              ) : (
                <img
                  className={`project-feature${project.portrait ? ' project-feature-portrait' : ''}`}
                  src={project.cover.src}
                  alt={project.cover.alt}
                />
              )}
            </div>

            {project.geometryNodes && <GeometryNodes {...project.geometryNodes} openGraph={text.project.openGraph} />}
            {project.galleries.map((gallery) => (
              <ProjectGallery
                key={gallery.images[0].src}
                {...gallery}
                portrait={project.portrait}
                openImage={text.project.openImage}
              />
            ))}
          </>
        ) : (
          <h1>{text.project.missing}</h1>
        )}
      </main>
      <footer className="portfolio-footer">© 2026 Artem Lobkov</footer>
    </div>
  );
}

export default ProjectPage;
