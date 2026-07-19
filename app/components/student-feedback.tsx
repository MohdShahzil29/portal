const feedback = [
  { quote: "I don’t have to open five different places before class anymore. My entire day just makes sense here.", name: "Meera Kapoor", course: "BBA · Year 2", initials: "MK", tone: "gold" },
  { quote: "The attendance and assignment view is honestly the calmest part of my Monday morning.", name: "Arjun Singh", course: "B.Com · Year 3", initials: "AS", tone: "ink" },
  { quote: "I found my internship and my closest campus community through the same portal. That says everything.", name: "Naina Patel", course: "BCA · Final Year", initials: "NP", tone: "clay" },
  { quote: "Events no longer feel like something you hear about after they happen. I finally feel connected.", name: "Kabir Rao", course: "BA Economics · Year 2", initials: "KR", tone: "sage" },
  { quote: "The portal gives me a clear picture of where I stand without making college feel like a spreadsheet.", name: "Aisha Mirza", course: "B.Sc · Year 1", initials: "AM", tone: "cream" },
  { quote: "From class material to placement updates, everything arrives exactly when I need it.", name: "Rohan Das", course: "MBA · Year 1", initials: "RD", tone: "gold" },
];

function FeedbackCard({ item }: { item: (typeof feedback)[number] }) {
  return (
    <article className={`feedback-card feedback-${item.tone}`}>
      <div className="feedback-quote">“</div>
      <p>{item.quote}</p>
      <footer>
        <span>{item.initials}</span>
        <div><b>{item.name}</b><small>{item.course}</small></div>
        <i>✦</i>
      </footer>
    </article>
  );
}

export function StudentFeedback() {
  const loop = [...feedback, ...feedback];

  return (
    <section className="feedback-section" aria-labelledby="feedback-title">
      <div className="feedback-heading">
        <h2 id="feedback-title">Made for students.<br /><em>Loved by them.</em></h2>
      </div>

      <div className="feedback-window">
        <div className="feedback-track">
          {loop.map((item, index) => <FeedbackCard item={item} key={`${item.initials}-${index}`} />)}
        </div>
      </div>

      <div className="feedback-summary">
        <div className="feedback-faces"><span>MK</span><span>AS</span><span>NP</span><span>KR</span></div>
        <p><strong>4.9 out of 5</strong><span>Average student experience rating</span></p>
        <div className="feedback-stars">★★★★★</div>
      </div>
    </section>
  );
}
