const About = () => {
  return (
    <section className="section-shell about-section" id="about">
      <div className="section-kicker">01 / About</div>
      <div className="about-layout">
        <h2 className="section-title">
          Design with <span>feeling.</span>
        </h2>
        <div className="about-copy about-me">
          <p className="about-lead">
            I&apos;m Abhishek Kumar, a Senior Graphic Designer &amp; Video Editor
            creating purposeful visuals across design, photography and motion.
          </p>
          <p>
            My work spans product visuals, brand-led graphics, thumbnails,
            posters, photography, videography and creative production. I bring
            each piece together with attention to composition, pacing, mood and
            clarity—building visuals that feel considered and communicate with
            intent.
          </p>
          <a className="text-link" href="#work">
            Explore selected work <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="about-rule">
        <span>Thoughtful craft</span>
        <span>Visual clarity</span>
        <span>Stories in motion</span>
      </div>
    </section>
  );
};

export default About;
