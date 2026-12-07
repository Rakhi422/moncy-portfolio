const services = [
  {
    number: "01",
    title: "Graphic Design",
    description:
      "Clear visual identities, campaign artwork and layouts shaped around a single strong idea.",
    mark: "Aa",
  },
  {
    number: "02",
    title: "Video Editing",
    description:
      "Carefully paced edits that bring together story, sound, rhythm and image.",
    mark: "▶",
  },
  {
    number: "03",
    title: "Motion Graphics",
    description:
      "Expressive movement and animated details that give visual stories more energy.",
    mark: "✳",
  },
  {
    number: "04",
    title: "Photography",
    description:
      "Intentional product and lifestyle imagery shaped by light, texture and composition.",
    mark: "◉",
  },
  {
    number: "05",
    title: "Videography",
    description:
      "On-location visual capture with an eye for atmosphere, detail and usable moments.",
    mark: "◌",
  },
  {
    number: "06",
    title: "Creative Production",
    description:
      "A considered process from visual direction and planning through to finished assets.",
    mark: "✳",
  },
];

const WhatIDo = () => {
  return (
    <section className="section-shell services-section whatIDO" id="services">
      <div className="section-kicker">02 / What I do</div>
      <div className="section-heading-row">
        <h2 className="section-title">
          Creative work, <span>thoughtfully made.</span>
        </h2>
        <p>
          A versatile creative practice, bringing design and moving image
          together with purpose.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-card-top">
              <span>{service.number}</span>
              <span className="service-mark" aria-hidden="true">
                {service.mark}
              </span>
            </div>
            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <span className="service-card-line" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhatIDo;
