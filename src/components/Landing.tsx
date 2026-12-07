import { mediaManifest } from "../data/mediaManifest";

const Landing = () => {
  return (
    <section className="hero-section landing-section" id="landingDiv">
      <span className="hero-home-anchor" id="home" />
      <div className="hero-grid" aria-hidden="true" />

      {/* Animated Character */}
      <div className="hero-character">
        <img
          src="/images/character/character.webp"
          alt="Abhishek Kumar"
          className="animated-character"
          width={1254}
          height={1254}
          decoding="async"
        />
      </div>

      <div className="hero-content landing-container">
        <p className="eyebrow"><span /> Senior graphic designer &amp; video editor</p>
        <h1>
          Visual ideas, <span>brought to life.</span>
        </h1>
        <p className="hero-description">
          From distinctive graphic design to purposeful video edits, I shape
          images and motion into clear, engaging stories.
        </p>
        <div className="hero-actions">
          {mediaManifest.resume ? (
            <a className="button button-primary" href={mediaManifest.resume} download>
              Download resume <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <button
              className="button button-muted"
              type="button"
              disabled
              title="No resume PDF was found in public/documents."
            >
              Resume PDF unavailable
            </button>
          )}
          <a className="button button-quiet" href="#contact">
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-meta">
          <span>Graphic design</span>
          <span>Video &amp; motion</span>
          <span>Photography</span>
        </div>
      </div>

      <a className="hero-scroll" href="#about">
        <span>Discover more</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
};

export default Landing;