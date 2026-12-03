import { useMemo, useState } from "react";
import { createReport, descriptions, formatBirthDate } from "./numerology.js";

const numberNotes = [
  [1, "Initiative", "Beginnings, independence, and choosing a direction. Ask: where would one small first step help?"],
  [2, "Connection", "Cooperation, patience, and attention to what happens between people. Ask: what needs listening?"],
  [3, "Expression", "Communication, imagination, and creative energy. Ask: what would you like to say or make?"],
  [4, "Foundations", "Structure, steadiness, and care for the details. Ask: which routine could support what matters?"],
  [5, "Change", "Curiosity, flexibility, and learning through experience. Ask: where could a fresh perspective help?"],
  [6, "Care", "Responsibility, belonging, and nurturing. Ask: how can you support others while caring for yourself?"],
  [7, "Inquiry", "Reflection, study, and looking below the surface. Ask: which question deserves more attention?"],
  [8, "Stewardship", "Ambition, practical influence, and how resources are used. Ask: what does success mean to you?"],
  [9, "Completion", "Compassion, perspective, and bringing a chapter to a close. Ask: what are you ready to finish?"],
];

function Eyebrow({ children }) { return <p className="eyebrow"><span className="eyebrow-line" />{children}</p>; }

function Reading() {
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [error, setError] = useState("");
  const report = useMemo(() => submitted ? createReport(submitted) : null, [submitted]);
  const today = new Date();
  const maxDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  function submit(event) {
    event.preventDefault();
    if (!date || date > maxDate || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) return setError("Enter a valid date in the past.");
    setError(""); setSubmitted(date);
  }
  return <section className="reading-section section-anchor" id="reading">
    <div className="section-intro"><div><Eyebrow>A personal starting point</Eyebrow><h2>Three numbers.<br /><span>One date.</span></h2></div><p className="intro-note">A birth date can be reduced in a few different ways. This reading shows three common birth-date numbers, with the method made visible.</p></div>
    <div className="reading-layout">
      <form className="birth-form" onSubmit={submit}>
        <label htmlFor="birth-date">Your date of birth</label>
        <div className="date-wrap"><span aria-hidden="true">◈</span><input id="birth-date" type="date" required max={maxDate} value={date} onChange={e => setDate(e.target.value)} aria-describedby="date-help" /></div>
        <p className="field-help" id="date-help">Calculated in your browser. No name is needed.</p>
        <button className="button button-primary form-submit" type="submit">Show my reading <span aria-hidden="true">↗</span></button>
        <p className="form-error" role="alert">{error}</p>
        <div className="privacy-note"><span aria-hidden="true">◇</span>Your date stays on this device.</div>
      </form>
      <div className="report" id="report" aria-live="polite">
        {!report ? <div className="report-empty"><div className="empty-orbit">?</div><div><h3>Your reading begins here</h3><p>Add a birth date to see your life path, birthday, and personal year numbers.</p></div></div> : <div className="report-result">
          <div className="report-heading"><div><p className="eyebrow">Your date map</p><h3>{formatBirthDate(submitted)}</h3></div></div>
          <div className="number-grid">{[
            ["Life path", report.lifePath, "Reduced from all digits in your date"],
            ["Birthday", report.birthday, "Reduced from the day of the month"],
            ["Personal year", report.personalYear, `A calendar-year theme for ${report.year}`],
          ].map(([label, value, helper]) => <article className="number-card" key={label}><div className="number-card-top"><span>{label}</span><span className="number-mark">✳</span></div><div className="number-value">{value}</div><h4>{descriptions[value].title}</h4><p>{descriptions[value].text}</p><small>{helper}</small></article>)}</div>
          <p className="report-disclaimer">A symbolic reading for reflection, not a prediction or professional advice.</p>
        </div>}
      </div>
    </div>
  </section>;
}

function Guide() {
  return <>
    <section className="guide-intro section-anchor" id="guide">
      <div><Eyebrow>Numerology, clearly organized</Eyebrow><h2>A symbolic language<br /><span>of numbers.</span></h2></div>
      <p>Numerology looks for meaning in numbers linked to a date or name. This guide focuses on birth-date numerology: how a number is calculated, what traditional interpretations may suggest, and how to use them as reflection prompts.</p>
    </section>
    <section className="topic-section section-anchor" id="foundations">
      <div className="topic-heading"><div><Eyebrow>01 · Foundations</Eyebrow><h2>Start with the <span>method.</span></h2></div><p>Different schools use different calculation rules and interpretations. The site uses one familiar digit-reduction approach and labels it as such.</p></div>
      <div className="info-grid three-col">
        <article className="info-card"><span className="card-index">A</span><h3>Reduce the digits</h3><p>Add the digits in a date, then add the digits of that total until a single digit remains. Some traditions pause at 11, 22, or 33.</p></article>
        <article className="info-card"><span className="card-index">B</span><h3>Keep the context</h3><p>A life-path number, birthday number, and personal-year number use different parts of a date. They are not interchangeable labels.</p></article>
        <article className="info-card"><span className="card-index">C</span><h3>Read as a prompt</h3><p>Meanings are symbolic interpretations, not measurements of character or reliable predictions. Keep what helps you think; leave the rest.</p></article>
      </div>
    </section>
    <section className="topic-section numbers-section section-anchor" id="numbers">
      <div className="topic-heading"><div><Eyebrow>02 · Number meanings</Eyebrow><h2>One through nine,<br /><span>as reflection prompts.</span></h2></div><p>These are short, contemporary summaries of common numerology themes. Traditions vary, and no number defines a person.</p></div>
      <div className="meaning-grid">{numberNotes.map(([number, theme, prompt]) => <article className="meaning-card" key={number}><span className="meaning-number">{number}</span><div><h3>{theme}</h3><p>{prompt}</p></div></article>)}</div>
    </section>
    <section className="topic-section section-anchor" id="master-numbers">
      <div className="topic-heading"><div><Eyebrow>03 · Master numbers</Eyebrow><h2>11, 22, and 33:<br /><span>why keep them?</span></h2></div><p>Some numerology traditions preserve these repeated digits before reducing them further. Others reduce them to 2, 4, and 6.</p></div>
      <div className="info-grid three-col">
        {[["11 / 2", "Intuition & cooperation", "Often paired with themes of inspiration and sensitivity; its reduced form points to cooperation."], ["22 / 4", "Vision & structure", "Often paired with making an idea practical; its reduced form points to foundations and steady work."], ["33 / 6", "Care & responsibility", "Often paired with compassion and service; its reduced form points to care and responsibility."]].map(([value, title, text]) => <article className="info-card master-card" key={value}><span className="master-value">{value}</span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
    <section className="topic-section calculation-section section-anchor" id="calculations">
      <div className="topic-heading"><div><Eyebrow>04 · A worked example</Eyebrow><h2>How the life path<br /><span>is reduced.</span></h2></div><p>Use the digits of the full date, not a calculation based only on the year or month.</p></div>
      <div className="calculation-card"><div className="calc-date">17 · 08 · 1992</div><div className="calc-steps"><p><span>01</span> Add every digit: 1 + 7 + 0 + 8 + 1 + 9 + 9 + 2 = 37</p><p><span>02</span> Reduce the total: 3 + 7 = 10</p><p><span>03</span> Reduce again: 1 + 0 = <strong>1</strong></p></div><p className="calc-note">This is one common method. Some systems calculate or interpret compound numbers differently.</p></div>
      <div className="info-grid three-col cycle-grid">
        <article className="info-card"><span className="card-index">01</span><h3>Life path</h3><p>Reduce all digits in the birth date. It is often read as a broad recurring theme.</p></article>
        <article className="info-card"><span className="card-index">02</span><h3>Birthday number</h3><p>Reduce the day of the month. Some readers keep the original day alongside the reduced number.</p></article>
        <article className="info-card"><span className="card-index">03</span><h3>Personal year</h3><p>Add the birth month, birth day, and current year, then reduce. Many readers treat it as a yearly reflection theme.</p></article>
      </div>
    </section>
    <section className="source-note section-anchor" id="sources"><div><Eyebrow>Reading notes & source</Eyebrow><h2>Curious, with<br /><span>the source in view.</span></h2></div><div><p>This guide is a concise, independently written introduction. Its reference library is the scanned numerology PDF you supplied. The file is labelled “numerology-various-authors-471.pdf”; it contains 109 pages, and its searchable text was produced with OCR, so some words may be imperfect.</p><p>Use the book chat to find relevant passages and page references. The calculations and short summaries on this site are written for orientation; interpretations differ across authors and numerology traditions.</p></div></section>
  </>;
}

function KnowledgeChat() {
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function send(raw) {
    const question = raw.trim();
    if (!question || busy) return;
    setMessages(current => [...current, { role: "user", text: question }]); setValue(""); setBusy(true); setError("");
    try {
      const response = await fetch("/api/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "I could not search the reference right now.");
      setMessages(current => [...current, { role: "assistant", text: data.answer, sources: data.sources || [] }]);
    } catch (e) { setError(e.message || "The guide chat is temporarily unavailable."); }
    finally { setBusy(false); }
  }
  function submit(e) { e.preventDefault(); send(value); }
  return <section className="chat-section section-anchor" id="chat">
    <div className="chat-copy"><Eyebrow>05 · Ask the reference</Eyebrow><h2>A book question.<br /><span>A page to follow.</span></h2><p>Ask about a numerology idea. The chat searches the scanned reference and shows the page range it found, so you can follow up in context.</p><p className="chat-note">It retrieves relevant passages; OCR errors or differing schools may affect the result.</p><a className="text-link" href="#sources">See the source notes <span aria-hidden="true">↗</span></a></div>
    <div className="chat-card">
      <div className="chat-header"><div className="bot-avatar">✳</div><div className="bot-name"><strong>Orbit · book guide</strong><span>{busy ? "Searching the reference…" : "Numerology knowledge chat"}</span></div><span className="chat-menu" aria-hidden="true">•••</span></div>
      <div className="chat-body" aria-live="polite"><div className="chat-date">REFERENCE CHAT</div><div className="bubble bot-bubble">Hello. Ask me what a number means, how a birth-date calculation works, or where a topic appears in the book.</div>
        {messages.map((item, i) => <div className={`message-stack ${item.role}`} key={`${i}-${item.role}`}><div className={`bubble ${item.role === "user" ? "user-bubble" : "bot-bubble"}`}>{item.text}</div>{item.sources?.length > 0 && <div className="source-citations">{item.sources.map((s, j) => <span key={j}>{s.source_title} · pp. {s.page_start}{s.page_end !== s.page_start ? `–${s.page_end}` : ""}</span>)}</div>}</div>)}
        {busy && <div className="bubble bot-bubble typing">Looking through the source…</div>}
        {!messages.length && <div className="quick-prompts"><button type="button" onClick={() => send("What is a life path number?")}>What is a life path number?</button><button type="button" onClick={() => send("How are master numbers treated?")}>How do master numbers work?</button><button type="button" onClick={() => send("How do I calculate a personal year?")}>What is a personal year?</button></div>}
      </div>
      {error && <p className="chat-error" role="alert">{error}</p>}
      <form className="chat-input" onSubmit={submit}><label className="visually-hidden" htmlFor="chat-message">Ask a question about numerology</label><input id="chat-message" type="text" maxLength="600" placeholder="Ask about a numerology topic…" autoComplete="off" value={value} onChange={e => setValue(e.target.value)} /><button type="submit" aria-label="Send question" disabled={busy || !value.trim()}>↑</button></form>
      <div className="chat-foot">Answers are grounded in the supplied reference · Page citations included</div>
    </div>
  </section>;
}

export default function App() {
  const botUsername = import.meta.env.VITE_TELEGRAM_BOT_USERNAME?.replace(/^@/, "");
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#top" aria-label="Orbit home"><span className="brand-mark">✳</span>orbit</a><nav aria-label="Main navigation"><a href="#guide">The guide</a><a href="#numbers">Number meanings</a><a href="#chat">Book chat</a></nav><a className="top-cta" href={botUsername ? `https://t.me/${botUsername}` : "#chat"} target={botUsername ? "_blank" : undefined} rel={botUsername ? "noreferrer" : undefined}>{botUsername ? "Open Telegram bot" : "Ask the guide"} <span aria-hidden="true">↗</span></a></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><Eyebrow>A clear guide to birth-date numerology</Eyebrow><h1>Numbers for<br /><span>new perspective.</span></h1><p className="hero-desc">Explore the calculations, meanings, and traditions behind numerology—then ask the reference book a question.</p><div className="hero-actions"><a className="button button-primary" href="#guide">Explore the guide <span aria-hidden="true">↓</span></a><a className="button button-outline" href="#reading">Calculate your numbers <span aria-hidden="true">↗</span></a></div><div className="hero-footnote"><span className="tiny-star">✳</span>Symbolic practice · multiple interpretations · your own judgment</div></div>
        <div className="orbit-art" aria-label="An abstract illustration of a glowing orbit"><div className="orbit-glow"/><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-ring ring-three"/><div className="orbit-center"><span>✳</span><small>meaning in<br/>the pattern</small></div><span className="orbit-label label-top">A number, a question</span><span className="orbit-label label-bottom">Your own perspective</span><span className="orbit-dot dot-one"/><span className="orbit-dot dot-two"/><span className="orbit-dot dot-three"/></div>
      </section>
      <Guide />
      <Reading />
      <KnowledgeChat />
      <section className="method-strip"><div className="method-symbol">✳</div><div><p className="eyebrow">A thoughtful way to explore</p><h2>Patterns to ponder.<br/><span>Room to decide.</span></h2></div><p>Numerology is a cultural and symbolic practice. This site shares common interpretations for curiosity and reflection, not scientific claims or predictions.</p><a className="button button-outline" href="#sources">Source & method <span>↗</span></a></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-mark">✳</span>orbit</a><span>For reflection, not prediction.</span><a href="#top">Back to the beginning ↑</a></footer>
  </div>;
}
