import Image from "next/image";
import campusImage from "../../public/stella-campus-life.png";

export function LifeAtStella() {
  return (
    <section className="life-section" id="support">
      <header className="life-header">
        <h2>Life at <em>Stella.</em></h2>
        <div>
          <span>BEYOND THE CLASSROOM</span>
          <p>The people you meet, the things you try, and the moments that stay long after the semester ends.</p>
        </div>
      </header>

      <div className="life-canvas">
        <Image
          className="life-image"
          src={campusImage}
          alt="Stella students spending time together in the campus courtyard"
          sizes="(max-width: 700px) 100vw, 1280px"
        />
        <div className="life-shade" />
        <div className="life-caption">
          <span>THIS WEEK AT STELLA</span>
          <h3>Come for the course.<br />Stay for the community.</h3>
        </div>
        <div className="life-date"><strong>24</strong><span>JUL<br />FRIDAY</span></div>

        <div className="life-events">
          <article><span className="event-time">12:45</span><div><b>Open Studio</b><small>Design Club · Studio 3</small></div><i>↗</i></article>
          <article><span className="event-time">16:00</span><div><b>Stella Social</b><small>Central Courtyard</small></div><i>↗</i></article>
          <article><span className="event-time">18:30</span><div><b>Acoustic Evening</b><small>Amphitheatre</small></div><i>↗</i></article>
        </div>
      </div>

      <div className="life-footer">
        <p><strong>36</strong><span>student-led<br />communities</span></p>
        <p><strong>120+</strong><span>campus events<br />every semester</span></p>
        <p><strong>1</strong><span>place where everyone<br />can belong</span></p>
      </div>
    </section>
  );
}
