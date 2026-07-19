const moments = [
  {
    time: "08:45", period: "MORNING", title: "Walk into class prepared.",
    text: "Your day starts with the right material, the right room and nothing left to chase.",
    type: "class",
  },
  {
    time: "12:30", period: "AFTERNOON", title: "Find your people between lectures.",
    text: "Clubs, conversations and campus moments surface when they matter—not after they pass.",
    type: "campus",
  },
  {
    time: "16:10", period: "EVENING", title: "Leave closer to your future.",
    text: "A skill completed, an internship saved, a clearer next step before the day is done.",
    type: "career",
  },
];

function MomentVisual({ type }: { type: string }) {
  if (type === "class") return (
    <div className="moment-ui class-ui">
      <div className="moment-ui-top"><span>Next class</span><b>In 15 min</b></div>
      <div className="class-ui-main"><span>BA</span><p><b>Business Analytics</b><small>Room 204 · Dr. Mehra</small></p><i>↗</i></div>
      <div className="class-ui-material"><span>✓</span><p><b>Reading complete</b><small>Week 4 · Predictive models</small></p></div>
    </div>
  );

  if (type === "campus") return (
    <div className="moment-ui campus-ui">
      <div className="campus-poster"><small>STELLA PRESENTS</small><strong>OPEN<br />STUDIO</strong><span>✦</span></div>
      <div className="campus-ui-info"><span>HAPPENING TODAY</span><b>Design Club Social</b><small>Central Courtyard · 12:45 PM</small><div><i /><i /><i /><em>+42 joining</em></div></div>
    </div>
  );

  return (
    <div className="moment-ui career-ui">
      <div className="career-ui-head"><span>Opportunity match</span><b>94%</b></div>
      <div className="career-ui-role"><span>T</span><p><b>Strategy Intern</b><small>Tata Digital · Mumbai</small></p><i>Saved</i></div>
      <div className="career-ui-progress"><p><span>Profile strength</span><b>Strong</b></p><i><span /></i></div>
    </div>
  );
}

export function StudentExperienceSection() {
  return (
    <section className="day-section" id="resources">
      <div className="day-intro">
        <h2>Stella moves<br /><em>with you.</em></h2>
        <p>Not another dashboard to manage. A quieter, smarter layer behind your whole college day.</p>
        <div className="day-stat"><strong>01</strong><span>connected place<br />for every student</span></div>
      </div>

      <div className="day-timeline">
        {moments.map((moment) => (
          <article className="day-moment" key={moment.time}>
            <div className="moment-copy">
              <time>{moment.time}<small>{moment.period}</small></time>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
            </div>
            <MomentVisual type={moment.type} />
          </article>
        ))}
      </div>
    </section>
  );
}
