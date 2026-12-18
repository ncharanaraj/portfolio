const details = [
  ["Focus", "Front-end development"],
  ["Frameworks", "React and Angular"],
  ["Language", "TypeScript"],
  ["Full stack", "MongoDB, Express, React and Node.js"],
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <div className="page-shell intro-grid">
        <div className="about-copy">
          <p className="section-label">[01 // About]</p>
          <h2 id="about-title">Behind the Code.</h2>
          <p>
            I like working on the details that make an interface easier to use.
            Can someone complete a form with a keyboard? Does a dashboard stay
            readable on a phone? What happens when a request fails?
          </p>
          <p>
            In React and Angular, I use TypeScript and reusable components to
            keep those behaviors consistent. When a feature needs backend work,
            I use Node.js, Express and MongoDB to connect the interface to its
            data.
          </p>
        </div>
        <dl className="developer-details">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
