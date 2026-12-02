import { useMemo, useState } from "react";
import { createReport, formatBirthDate } from "./numerology.js";

const helpAnswers = [
  [/life path/i, "Your life path number comes from adding the digits in your full birth date and reducing the total. Numerology readers often use it as a broad theme to reflect on. Enter your date above to see yours."],
  [/personal year/i, "A personal year number is calculated from your birth month and day plus the current year. It can be used as a reflection theme for the year, rather than a forecast."],
  [/master number/i, "Some numerology traditions keep 11, 22, and 33 as master numbers instead of reducing them to 2, 4, and 6. Interpretations vary, so treat them as prompts rather than fixed labels."],
  [/my number|my reading|birth date|calculate/i, "Enter your birth date in the reading section and Orbit will calculate your life path, birthday, and personal year numbers in your browser."],
  [/hello|hi|hey/i, "Hello! Ask me about life path, birthday, personal year, or master numbers. You can also enter your birth date above for a personal reading."],
];

function NumberCard({ label, value, helper, description }) {
  return <article className="number-card"><div className="number-card-top"><span>{label}</span><span className="number-mark" aria-hidden="true">✳</span></div><div className="number-value">{value}</div><h4>{description.title}</h4><p>{description.text}</p><small>{helper}</small></article>;
}

function Report({ date, report }) {
  const [copied, setCopied] = useState(false);
  const items = report ? [
    { label: "Life path", value: report.lifePath, helper: "The overall path through your date" },
    { label: "Birthday", value: report.birthday, helper: "The day of the month you arrived" },
    { label: "Personal year", value: report.personalYear, helper: `A theme for ${report.year}` },
  ] : [];
  async function copy() {
    const reading = `${formatBirthDate(date)}\n\n${items.map(({ label, value, helper }) => {
      const d = report.descriptions[value];
      return `${label}: ${value} — ${d.title}. ${d.text}`;
    }).join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(reading);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { setCopied(false); }
  }
  return <div className="report" id="report" aria-live="polite">
    {!report ? <div className="report-empty"><div className="empty-orbit"><span>?</span></div><div><h3>Your reading begins here</h3><p>Add your birth date to see your life path, birthday, and personal year numbers.</p></div></div> : <div className="report-result">
      <div className="report-heading"><div><p className="eyebrow">Your date map</p><h3>{formatBirthDate(date)}</h3></div><button className="copy-button" type="button" onClick={copy}>{copied ? "Copied" : "Copy reading"}</button></div>
      <div className="number-grid">{items.map((item) => <NumberCard key={item.label} {...item} description={report.descriptions[item.value]} />)}</div>
      <p className="report-disclaimer">Numerology is a symbolic practice for reflection, not a prediction or a substitute for professional advice.</p>
    </div>}
  </div>;
}

function BirthReading() {
  const [date, setDate] = useState("");
  const [submittedDate, setSubmittedDate] = useState("");
  const [error, setError] = useState("");
  const report = useMemo(() => submittedDate ? createReport(submittedDate) : null, [submittedDate]);
  const today = new Date();
  const maxDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  function submit(event) {
    event.preventDefault();
    if (!date || date > maxDate || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) {
      setError("Please enter a valid date in the past.");
      return;
    }
    setError("");
    setSubmittedDate(date);
    window.setTimeout(() => document.querySelector("#report")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 0);
  }
  return <section className="reading-section" id="reading">
    <div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-line" />Start with what you know</p><h2>Let’s find your<br /><span>starting point.</span></h2></div><p className="intro-note">Your birth date is enough to map a few classic numerology numbers. We’ll keep it simple, personal, and grounded.</p></div>
    <div className="reading-layout">
      <form className="birth-form" onSubmit={submit}>
        <label htmlFor="birth-date">Your date of birth</label>
        <div className="date-wrap"><span aria-hidden="true">▦</span><input id="birth-date" name="birth-date" type="date" required max={maxDate} value={date} onChange={(event) => setDate(event.target.value)} aria-describedby="date-help" /></div>
        <p className="field-help" id="date-help">Used only to calculate your reading on this device.</p>
        <button className="button button-primary form-submit" type="submit">Show my reading <span aria-hidden="true">↗</span></button>
        <p className="form-error" role="alert">{error}</p>
        <div className="privacy-note"><span aria-hidden="true">◇</span>Your date stays in your browser.</div>
      </form>
      <Report date={submittedDate} report={report} />
    </div>
  </section>;
}

function ChatPreview() {
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState("");
  function send(message) {
    const clean = message.trim();
    if (!clean) return;
    const answer = helpAnswers.find(([pattern]) => pattern.test(clean))?.[1] ?? "I can help with life path, birthday, personal year, and master numbers. Try asking about one of those, or enter your birth date above for a full reading.";
    setMessages((current) => [...current, { from: "user", text: clean }, { from: "bot", text: answer }]);
    setValue("");
  }
  function submit(event) { event.preventDefault(); send(value); }
  return <section className="chat-section" id="how">
    <div className="chat-copy"><p className="eyebrow"><span className="eyebrow-line" />A guide in your pocket</p><h2>Curious about<br />a number? <span>Ask away.</span></h2><p>Try a question in the chat, or connect the Telegram bot when it’s deployed.</p><a className="text-link" href="#telegram-preview">Explore the chat <span aria-hidden="true">↘</span></a></div>
    <div className="chat-card" id="telegram-preview">
      <div className="chat-header"><div className="bot-avatar">✳</div><div className="bot-name"><strong>Orbit numerology</strong><span>Chat preview</span></div><span className="chat-menu" aria-hidden="true">•••</span></div>
      <div className="chat-body" aria-live="polite"><div className="chat-date">TODAY</div><div className="bubble bot-bubble">Hi there! I can help you explore your birth-date numbers. What would you like to know?</div>
        {messages.map((message, index) => <div className={`bubble ${message.from}-bubble`} key={`${index}-${message.from}`}>{message.text}</div>)}
        {!messages.length && <div className="quick-prompts"><button type="button" onClick={() => send("What is a life path number?")}>What is a life path number?</button><button type="button" onClick={() => send("What is a personal year?")}>What is a personal year?</button><button type="button" onClick={() => send("Tell me about master numbers")}>Tell me about master numbers</button></div>}
      </div>
      <form className="chat-input" onSubmit={submit}><label className="visually-hidden" htmlFor="chat-message">Ask Orbit a question</label><input id="chat-message" type="text" placeholder="Ask about your numbers…" autoComplete="off" value={value} onChange={(event) => setValue(event.target.value)} /><button type="submit" aria-label="Send message">↑</button></form>
      <div className="chat-foot">A guided preview · Telegram bot setup is documented below</div>
    </div>
  </section>;
}

function App() {
  const botUsername = import.meta.env.VITE_TELEGRAM_BOT_USERNAME?.replace(/^@/, "");
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#top" aria-label="Orbit home"><span className="brand-mark" aria-hidden="true">✳</span>orbit</a><nav aria-label="Main navigation"><a href="#reading">Your reading</a><a href="#how">The method</a></nav><a className="top-cta" href={botUsername ? `https://t.me/${botUsername}` : "#telegram-preview"} target={botUsername ? "_blank" : undefined} rel={botUsername ? "noreferrer" : undefined}>{botUsername ? "Open Telegram bot" : "Get your reading"} <span aria-hidden="true">↗</span></a></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" />A little pattern, a little perspective</p><h1>Your date.<br />A different <span>perspective.</span></h1><p className="hero-desc">Explore the number patterns in your birth date with a personal reading made to meet you where you are.</p><div className="hero-actions"><a className="button button-primary" href="#reading">Reveal my numbers <span aria-hidden="true">↘</span></a><span className="quiet-note"><span className="lock" aria-hidden="true">◈</span>No name needed</span></div><div className="hero-footnote"><span className="tiny-star" aria-hidden="true">✳</span>For reflection, curiosity, and the next good question.</div></div>
        <div className="orbit-art" aria-label="An abstract illustration of a glowing orbit"><div className="orbit-glow" /><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-ring ring-three" /><div className="orbit-center"><span>✳</span><small>your date<br />in motion</small></div><span className="orbit-label label-top">A new cycle</span><span className="orbit-label label-bottom">Your own rhythm</span><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /></div>
      </section>
      <BirthReading />
      <ChatPreview />
      <section className="method-strip"><div className="method-symbol" aria-hidden="true">✳</div><div><p className="eyebrow">A clear, classic method</p><h2>Patterns to ponder.<br /><span>Room to decide.</span></h2></div><p>Orbit reduces the digits in your birth date using a common numerology method. Your reading offers themes to consider; you stay the author of your own story.</p><a className="button button-outline" href="#reading">Try your date <span aria-hidden="true">↗</span></a></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">✳</span>orbit</a><span>Made for reflection, not prediction.</span><a href="#reading">Back to your reading ↑</a></footer>
  </div>;
}

export default App;
