import { mediaManifest } from "../data/mediaManifest";

const blazeProject = mediaManifest.graphics.projects.find((project) =>
  project.name.toLowerCase().includes("blaze ceramic")
);
const jordanProject = mediaManifest.graphics.projects.find((project) =>
  project.name.toLowerCase().includes("jordan")
);
const motionGraphic = mediaManifest.videos["motion-graphics"]?.[0];

const projects = [
  {
    number: "01",
    title: "Framed Stabler Streetwear Brand Poster",
    category: "Branding",
    description:
      "An editorial streetwear direction that pairs confident typography with strong visual hierarchy.",
    image: mediaManifest.graphics.branding[0],
    href: "#graphics",
    linkLabel: "View graphics",
  },
  {
    number: "02",
    title: blazeProject?.name ?? "Product Visuals",
    category: "Creative production",
    description:
      "A cohesive product image set shaped by controlled composition, texture and warm visual tone.",
    image: blazeProject?.images[0],
    href: "#photography",
    linkLabel: "View photography",
  },
  {
    number: "03",
    title: jordanProject?.name ?? "Product Photography",
    category: "Photography",
    description:
      "A considered product photograph with emphasis on material, form and precise studio lighting.",
    image: jordanProject?.images[0],
    href: "#photography",
    linkLabel: "View photography",
  },
];

const Work = () => {
  return (
    <section className="section-shell selected-work-section" id="work">
      <div className="section-kicker">07 / Selected projects</div>
      <div className="section-heading-row">
        <h2 className="section-title">
          Creative <span>work.</span>
        </h2>
        <p>
          Explore the portfolio through its three core disciplines.
        </p>
      </div>
      <div className="work-category-grid" aria-label="Work categories">
        <a className="work-category-card" href="#video">
          <span>01</span>
          <strong>Videos</strong>
          <small>Editing, pacing &amp; motion</small>
          <i aria-hidden="true">↗</i>
        </a>
        <a className="work-category-card" href="#graphics">
          <span>02</span>
          <strong>Graphic Designs</strong>
          <small>Identity, posters &amp; campaigns</small>
          <i aria-hidden="true">↗</i>
        </a>
        <a className="work-category-card" href="#photography">
          <span>03</span>
          <strong>Photography</strong>
          <small>Product, light &amp; composition</small>
          <i aria-hidden="true">↗</i>
        </a>
      </div>
      <div className="selected-work-grid">
        {projects.map((project) => (
          <article className="selected-project-card" key={project.number}>
            <div className="selected-project-media">
              {project.image ? (
                <a
                  className="selected-project-link"
                  href={project.href}
                  aria-label={`Open the ${project.category} work section`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-open-label" aria-hidden="true">
                    {project.linkLabel} ↗
                  </span>
                </a>
              ) : (
                <div className="media-unavailable">Image not found</div>
              )}
              <span className="project-index">{project.number}</span>
            </div>
            <div className="selected-project-meta">
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
        {motionGraphic && (
          <article className="selected-project-card selected-video-project">
            <div className="selected-project-media">
              <a className="selected-project-link selected-video-link" href="#video" aria-label="Open the video work section">
                <video
                  src={motionGraphic.src}
                  poster={motionGraphic.poster ?? undefined}
                  width={motionGraphic.width ?? undefined}
                  height={motionGraphic.height ?? undefined}
                  controls
                  preload="none"
                  playsInline
                  aria-label="Loading bar motion graphics preview"
                />
                <span className="project-open-label" aria-hidden="true">View video ↗</span>
              </a>
              <span className="project-index">04</span>
            </div>
            <div className="selected-project-meta">
              <div>
                <span>Motion graphics</span>
                <h3>Loading Bar Motion Study</h3>
              </div>
              <p>A short motion-graphics piece from the original video archive.</p>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

export default Work;
